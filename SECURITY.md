# Security and Privacy

This is a static documentation and testing site. It does not require accounts, collect credentials, or provide a server-side submission endpoint.

Browser-delivered HTML, CSS, and JavaScript are public implementation material even
when the repository is private. Do not place credentials, private server details,
unreleased business decisions, private test records, or privileged deployment values
in the site bundle.

## Report a concern

Open a GitHub issue only for concerns that can be described without posting private data. Do not include credentials, personal information, session tokens, private server addresses, or screenshots containing sensitive details.

## Safe-use boundary

- Test keyboard settings in a controlled environment before competitive use.
- Save the starting profile and change one value at a time.
- Keep the keyboard mode and firmware constant during a comparison.
- Restore the saved profile if control becomes unstable or normal typing is affected.
- Do not treat the cycle tester as hardware telemetry or a latency measurement tool.

## Maintainer checks

- Keep all third-party links on explicit HTTPS URLs and isolate new-tab links with
  `rel="noopener"`.
- Insert translated labels as text. Keep navigation targets tied to known page elements.
- Verify both tester script hashes in the hosting policy before release.
- Save only theme and language preferences. Keep practice scores in page memory.
- Range-check every numeric Cycle Tester value before calculation or display.
- Verify the deployed security headers and real 404 response after each Netlify update.
- Report actual coverage. A passing static check is not a penetration test,
  certification, or proof that every vulnerability is absent.
