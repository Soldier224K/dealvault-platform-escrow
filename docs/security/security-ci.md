# Security CI

## Overview

DealVault runs automated security checks in CI to catch vulnerabilities before they reach production. This document covers the security steps in the CI pipeline.

## CI Security Checks

### 1. npm Audit

Runs on every PR and push:

```yaml
- name: Audit dependencies
  run: npm audit --audit-level=high
```

Fails the build if any **high** or **critical** severity vulnerabilities are found.

### 2. Secret Scanning

GitHub Advanced Security / Gitleaks scans for accidentally committed secrets.

### 3. SAST (Static Analysis)

ESLint security plugins scan for common JavaScript security anti-patterns:
- `eslint-plugin-security`
- `eslint-plugin-no-unsanitized`

### 4. Docker Image Scanning

Production Docker images are scanned with **Trivy** before deployment.

## CI Workflow

See [`.github/workflows/test.yml`](../.github/workflows/test.yml) for the full CI pipeline configuration.

## Related Files

- [`.github/workflows/test.yml`](../.github/workflows/test.yml)
- [security.md](./security.md)
- [SECURITY_INTEGRATION_TESTS.md](./SECURITY_INTEGRATION_TESTS.md)

## TODO

- [ ] Add OWASP Dependency-Check to CI
- [ ] Document how to suppress false positives in npm audit
- [ ] Add Snyk integration
