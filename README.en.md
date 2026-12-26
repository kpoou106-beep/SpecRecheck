# SpecRecheck

[한국어](README.md) · [Runnable example](badge.mjs)

A developer asks an AI to include page 20 in the gold tier of a reading app. The patch fixes page 20, but page 10 now earns silver instead of bronze. **Both versions pass five of the same six inputs.** Looking at the failed rows reveals the regression.

Download [badge.mjs](badge.mjs) and run it with Node.js. This example has no dependencies and makes no network requests.

```sh
node badge.mjs
```

| Sampled behavior | Before | After | Corrected |
| --- | ---: | ---: | ---: |
| Tiers with all samples matching | 2/3 | 2/3 | 3/3 |
| Inputs matching the final requirements | 5/6 | 5/6 | 6/6 |

The final tiers are bronze (동) for pages 0–10, silver (은) for 11–19 and gold (금) from 20. Keeping the first comparison at `n >= 20` and restoring the second to `n > 10` fixes the six samples.

## Full workbench and availability

The Korean-language HTML workbench includes project instructions and one-time reviews for ChatGPT and Claude, source comparison, cross-checks between two responses, and JSON export and import. This repository contains a standalone example and documentation. We plan to offer the full workbench as a GitHub Sponsors benefit. Sponsorship and access are not live yet.

Open the purchased file locally. The workbench needs no hosted server or API key. You choose what to paste into an AI service. Model access is separate, behavior can vary, and sample results do not establish correctness for every input.

Please keep code, credentials, chat links, payment details and exported project files out of public issues. Include a minimal example, the expected result and the observed result.

SpecRecheck is an independent tool. It is not affiliated with OpenAI or Anthropic.
