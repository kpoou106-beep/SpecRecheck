# SpecRecheck

[한국어](README.md) · [English](README.en.md) · [简体中文](README.zh-CN.md) · [Français](README.fr.md)

> **RC29** · Run the public examples with Node.js. The sponsor ZIP includes the workbench in four languages and eight example projects. [Validation results](VALIDATION.md)

RC29 checks recorded evidence for false passes. The lab separates sample coverage from the verdict on the full requirement.

**The test score stayed at 5/6. Which behavior changed?**

SpecRecheck helps you compare AI-generated code against the original request and its explicit revisions. A review identifies what to preserve, what still needs evidence and what to ask the model to do next.

[English walkthrough](GUIDE.en.md) · [Run the example](badge.en.mjs) · [Korean walkthrough](GUIDE.md)

## Try the public example

A reading app awards Bronze for pages 0–10, Silver for 11–20 and Gold from 21. The request changes **only page 20** to gold. Download [badge.en.mjs](badge.en.mjs) with **Download raw file** and run it locally with Node.js. No extra packages, network requests or AI accounts are needed.

```sh
node badge.en.mjs
```

| Check | Before | After | Corrected |
| --- | --- | --- | --- |
| Page 10 | Bronze | **Silver, new regression** | Bronze |
| Page 20 | Silver | **Gold, fixed** | Gold |
| Ranges passing all sampled inputs | 2/3 | 2/3 | 3/3 |
| Inputs matching the final specification | 5/6 | 5/6 | 6/6 |

Keep `n >= 20` and restore the second comparison to `n > 10`. The remaining four samples stay unchanged. The example tests six values. It cannot establish correctness for every input.

## License for the public examples

The [MIT License](LICENSES/MIT.txt) applies only to the four example files below. Keep the copyright and permission notices in all copies or substantial portions of the code. The READMEs, guides, validation records, private sponsor workbench and ZIP are outside this license’s scope.

[badge.mjs](badge.mjs) · [badge.en.mjs](badge.en.mjs) · [badge.zh-CN.mjs](badge.zh-CN.mjs) · [badge.fr.mjs](badge.fr.mjs)

## Choose a language in RC29

Use **한국어 · English · 简体中文 · Français** at the top of the workbench. Interface labels, AI instructions and generated follow-ups change together. Your code, project data and recorded outputs stay unchanged. The [English guide](GUIDE.en.md) covers the public exercise and the offline workbench.

[한국어](GUIDE.md) · [English](GUIDE.en.md) · [简体中文](GUIDE.zh-CN.md) · [Français](GUIDE.fr.md)

## Workbench access

The public repository contains the example and documentation. When sponsorship is available, the **US$3 monthly SpecRecheck 작업실 tier** includes a read-only invitation for personal GitHub accounts. Organization accounts cannot receive this invitation.

The RC29 ZIP includes the offline HTML workbench, instructions for ChatGPT and Claude, two JSON examples per language and four localized quick-start guides. Sponsors can access updates published during their sponsorship. AI accounts, subscriptions and individual support are separate from the workbench.

1. Accept the invitation using the sponsoring personal account. Download the ZIP from the repository README and extract it. Open `SpecRecheck.html` in Chrome.
2. Select **English**, then **ChatGPT workbench** or **Claude workbench**. Select **Open**, choose `01-regression.en.json`, then **Preview → Open this project**. Inspect pages 10 and 20.
3. Repeat with `02-repaired.en.json`. The latest comparison should show six passes and zero new regressions. Use **Save JSON** before changing projects.

The HTML runs locally without a server or API key. You choose what to share with AI services. Model agreement alone cannot verify that a test ran.

[Report a problem](https://github.com/kpoou106-beep/SpecRecheck/issues) with a synthetic example, expected and observed results, and your environment. Keep credentials, private code, chat links, payment details and backup files out of public issues.

SpecRecheck is an independent tool. It is not affiliated with OpenAI or Anthropic.
