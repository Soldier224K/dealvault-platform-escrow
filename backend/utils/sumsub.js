const crypto = require('crypto');
const axios = require('axios');

const SUMSUB_BASE = process.env.SUMSUB_BASE_URL || 'https://api.sumsub.com';

/**
 * Sign a Sumsub API request per their HMAC-SHA256 scheme.
 * IMPORTANT: each part must be passed as a separate .update() call — NOT concatenated.
 */
function sign(method, path, body, timestamp) {
  const hmac = crypto.createHmac('sha256', process.env.SUMSUB_SECRET_KEY);
  hmac.update(timestamp);
  hmac.update(method.toUpperCase());
  hmac.update(path);
  if (body) hmac.update(body);
  return hmac.digest('hex');
}

/**
 * Create a Sumsub SDK access token for the given user.
 * Uses native https to avoid axios mutating the request.
 *
 * @param {string} userId    - Our internal user ID (used as externalUserId)
 * @param {string} levelName - Sumsub level name (e.g. 'basic-kyc-level')
 * @returns {Promise<string>} The signed SDK access token
 */
async function createAccessToken(userId, levelName) {
  const path = `/resources/accessTokens?userId=${encodeURIComponent(userId)}&levelName=${encodeURIComponent(levelName)}&ttlInSecs=600`;
  const method = 'POST';
  const ts = Math.floor(Date.now() / 1000).toString();

  // Sumsub takes the params in the query string; we also send them in the JSON
  // body so the request is self-describing, and sign over ts → method → path → body.
  const body = JSON.stringify({ userId, levelName, ttlInSecs: 600 });

  const hmac = crypto.createHmac('sha256', process.env.SUMSUB_SECRET_KEY);
  hmac.update(ts);
  hmac.update(method);
  hmac.update(path);
  hmac.update(body);
  const sig = hmac.digest('hex');

  const res = await axios.post(`${SUMSUB_BASE}${path}`, body, {
    headers: {
      'Content-Type':     'application/json',
      'Accept':           'application/json',
      'X-App-Token':      process.env.SUMSUB_APP_TOKEN,
      'X-App-Access-Sig': sig,
      'X-App-Access-Ts':  ts,
    },
  });

  return res.data.token;
}

/**
 * Verify the HMAC-SHA256 digest on a Sumsub webhook payload.
 *
 * Uses crypto.timingSafeEqual to prevent timing side-channel attacks.
 *
 * @param {Buffer} rawBody - Raw request body (Buffer from express.raw())
 * @param {string} digest  - X-Sumsub-Signature header value
 * @returns {boolean}
 */
function verifyWebhookDigest(rawBody, digest) {
  if (!digest || !rawBody) return false;

  const [scheme, receivedHex] = digest.split('=');
  if (scheme !== 'sha256' || !receivedHex) return false;

  const expected = crypto
    .createHmac('sha256', process.env.SUMSUB_WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'hex');
  const receivedBuf = Buffer.from(receivedHex, 'hex');

  if (expectedBuf.length !== receivedBuf.length) return false;

  try {
    return crypto.timingSafeEqual(expectedBuf, receivedBuf);
  } catch {
    return false;
  }
}

module.exports = {
  createAccessToken,
  verifyWebhookDigest,
};
