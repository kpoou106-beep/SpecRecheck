# SpecRecheck

**The test score stayed at 5/6. Which behavior changed?**

SpecRecheck helps you compare AI-generated code against the original request and its explicit revisions. A review identifies what to preserve, what still needs evidence and what to ask the model to do next.

[한국어](README.md) · [Run the example](badge.mjs) · [Korean walkthrough](GUIDE.md)

## Try the public example

A reading app awards bronze (동) for pages 0–10, silver (은) for 11–20 and gold (금) from 21. The request changes **only page 20** to gold. Download [badge.mjs](badge.mjs) with **Download raw file** and run it locally with Node.js. No extra packages, network requests or AI accounts are needed.

```sh
node badge.mjs
```

| Check | Before | After | Corrected |
| --- | --- | --- | --- |
| Page 10 | Bronze | **Silver, new regression** | Bronze |
| Page 20 | Silver | **Gold, fixed** | Gold |
| Ranges passing all sampled inputs | 2/3 | 2/3 | 3/3 |
| Inputs matching the final specification | 5/6 | 5/6 | 6/6 |

Keep `n >= 20` and restore the second comparison to `n > 10`. The remaining four samples stay unchanged. The example tests six values. It cannot establish correctness for every input.

## Workbench access

The public repository contains the example and documentation. Sponsorship is unavailable while GitHub reviews the profile. Once active, the **US$3 monthly SpecRecheck 작업실 tier** includes a read-only invitation for personal GitHub accounts. Organization accounts cannot receive this invitation.

The private repository offers the Korean HTML workbench, ChatGPT and Claude instructions, two JSON examples and updates posted during your sponsorship. AI accounts, subscriptions and individual support are separate from the workbench.

1. Accept the invitation using the sponsoring personal account. Download the ZIP from the repository README and extract it. Open `SpecRecheck.html` in Chrome.
2. Choose **ChatGPT 작업실** or **Claude 작업실**. Use **열기 → JSON 파일 선택** to select `01-regression.json`, then **미리보기 → 이 프로젝트 열기**. Inspect pages 10 and 20.
3. Repeat with `02-repaired.json`. The latest comparison should show six passes and zero new regressions. Save your own projects with **JSON 저장** before switching files.

The HTML runs locally without a server or API key. You choose what to share with AI services. Model agreement alone cannot verify that a test ran.

[Report a problem](https://github.com/kpoou106-beep/SpecRecheck/issues) with a synthetic example, expected and observed results, and your environment. Keep credentials, private code, chat links, payment details and backup files out of public issues.

SpecRecheck is an independent tool. It is not affiliated with OpenAI or Anthropic.
