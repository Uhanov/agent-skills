# Focused method

Define trust boundaries, assets and threat model. Check server-side authorization per object/action, tenant isolation, parameterized queries, output encoding, CSRF where cookie auth applies, session lifecycle and secret handling. Validate untrusted input at boundaries. Use safe local tests with synthetic data; do not probe external systems without permission. Prioritize exploitability and impact, report evidence and remediation; never claim absence of vulnerabilities.

## Reference bibliography
- https://owasp.org/www-project-application-security-verification-standard/
- https://cheatsheetseries.owasp.org/

Consult current official requirements when relevant; links are reference starting points, not proof of completed verification.
