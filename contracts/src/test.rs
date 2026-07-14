#![cfg(test)]

use crate::{EscrowContract, EscrowContractClient, DealState, DataKey};
use soroban_sdk::{testutils::{Address as _, Events}, Address, Env, Symbol, IntoVal, token};

fn setup_test<'a>() -> (Env, EscrowContractClient<'a>, Address, Address, Address, Address, token::Client<'a>, token::StellarAssetClient<'a>) {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register_contract(None, EscrowContract);
    let client = EscrowContractClient::new(&env, &contract_id);

    let maintainer = Address::generate(&env);
    let contributor = Address::generate(&env);
    let platform_wallet = Address::generate(&env);
    let admin = Address::generate(&env);

    // Create a mock USDC token
    let token_admin = Address::generate(&env);
    let usdc_id = env.register_stellar_asset_contract_v2(token_admin.clone());
    let usdc_client = token::Client::new(&env, &usdc_id.address());
    let usdc_stellar_client = token::StellarAssetClient::new(&env, &usdc_id.address());

    // Mint some USDC to the maintainer
    usdc_stellar_client.mint(&maintainer, &1000);

    (env, client, maintainer, contributor, platform_wallet, admin, usdc_client, usdc_stellar_client)
}

#[test]
fn test_fund_and_release() {
    let (env, client, maintainer, contributor, platform_wallet, admin, usdc_client, _) = setup_test();

    let deal_id = Symbol::new(&env, "DEAL_123");
    let amount = 100;

    // Maintainer funds escrow
    client.fund_escrow(
        &deal_id,
        &maintainer,
        &contributor,
        &usdc_client.address,
        &amount,
        &platform_wallet,
        &admin,
    );

    // Check balances after funding
    assert_eq!(usdc_client.balance(&maintainer), 900);
    assert_eq!(usdc_client.balance(&client.address), 100);

    // Maintainer releases funds
    client.release_funds(&deal_id, &maintainer);

    // Check balances after release
    // Contributor gets 98%, platform gets 2%
    assert_eq!(usdc_client.balance(&client.address), 0);
    assert_eq!(usdc_client.balance(&contributor), 98);
    assert_eq!(usdc_client.balance(&platform_wallet), 2);
}

#[test]
fn test_fund_and_refund() {
    let (env, client, maintainer, contributor, platform_wallet, admin, usdc_client, _) = setup_test();

    let deal_id = Symbol::new(&env, "DEAL_456");
    let amount = 100;

    // Maintainer funds escrow
    client.fund_escrow(
        &deal_id,
        &maintainer,
        &contributor,
        &usdc_client.address,
        &amount,
        &platform_wallet,
        &admin,
    );

    // Admin refunds maintainer
    client.refund_maintainer(&deal_id, &admin, &maintainer);

    // Check balances after refund
    assert_eq!(usdc_client.balance(&client.address), 0);
    assert_eq!(usdc_client.balance(&maintainer), 1000);
    assert_eq!(usdc_client.balance(&contributor), 0);
}

#[test]
#[should_panic(expected = "amount_zero")]
fn test_fund_zero_amount() {
    let (env, client, maintainer, contributor, platform_wallet, admin, usdc_client, _) = setup_test();
    let deal_id = Symbol::new(&env, "DEAL_789");
    
    client.fund_escrow(&deal_id, &maintainer, &contributor, &usdc_client.address, &0, &platform_wallet, &admin);
}
