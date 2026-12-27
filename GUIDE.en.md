# SpecRecheck walkthrough

[한국어](GUIDE.md) · [English](GUIDE.en.md) · [简体中文](GUIDE.zh-CN.md) · [Français](GUIDE.fr.md)

> **RC29** · Run the public examples with Node.js. The sponsor ZIP includes the workbench in four languages and eight example projects. [Validation results](VALIDATION.md)

RC29 checks recorded evidence for false passes. The lab separates sample coverage from the verdict on the full requirement.

## Upgrading from RC12

Keep separate copies of the original project JSON and lab backup. Extract RC29 into a new folder and import a project copy. Try the evidence diagnostic example in the lab. In v2 only one of three requirements passes, and the range check flags missing input 10. In v1 all three pass.

For `badge(9..11) = bronze`, testing only 9 and 11 leaves 10 unverified. Record the observed pair, for example `badge(10)=bronze`. Verify the source of the record separately.

[English overview](README.en.md)

Two versions of a function pass five of the same six tests. Did the change work? In this example, it fixed the result at 20 pages and broke the result at 10. You can spot both changes by comparing individual inputs.

**Section 1 works with the public example alone.** Sections 2–5 use the separate workbench ZIP. The workbench runs locally and does not sign in to ChatGPT or Claude. You choose what to copy into either service.

## 1. Review a change with the public example

Download [badge.en.mjs](badge.en.mjs) with **Download raw file**. In a terminal, open the folder containing the file and run this command with Node.js installed.

```sh
node badge.en.mjs
```

The script compares three implementations. You can also read the table below without running anything. To try a manual review, copy just this request into ChatGPT or Claude.

```text
Review this change to badge(n) in badge.en.mjs. Use the supplied records.
Distinguish them from any checks you performed yourself.

Originally, a nonnegative integer page count earned Bronze for 0–10,
Silver for 11–20 and Gold for 21 or more.
Change only page 20 to Gold. Keep all other results unchanged.

Before
const badge = n => n > 20 ? 'Gold' : n > 10 ? 'Silver' : 'Bronze'
After
const badge = n => n >= 20 ? 'Gold' : n >= 10 ? 'Silver' : 'Bronze'

Same environment, same inputs
Pages    0       10      11      19      20      21
Before   Bronze  Bronze  Silver  Silver  Silver  Gold
After    Bronze  Silver  Silver  Silver  Gold    Gold

Compare both versions with the three final ranges, then show the change
for each input. State what to preserve and the smallest fix. End with one
reusable follow-up prompt containing the exact current code and a retest.
```

### Check the reply

| Pages | Final expectation | Before | After | Change | After repair |
| ---: | --- | --- | --- | --- | --- |
| 0 | Bronze | Bronze | Bronze | Preserved | Bronze |
| 10 | Bronze | Bronze | Silver | New regression | Bronze |
| 11 | Silver | Silver | Silver | Preserved | Silver |
| 19 | Silver | Silver | Silver | Preserved | Silver |
| 20 | Gold | Silver | Gold | Fixed | Gold |
| 21 | Gold | Gold | Gold | Preserved | Gold |

Use the same final ranges for every version. A range passes this sample only when all its sampled inputs match.

| What you count | Before | After | After repair |
| --- | ---: | ---: | ---: |
| Ranges passing all sampled inputs | 2/3 (66.7%) | 2/3 (66.7%) | 3/3 (100.0%) |
| Matching inputs | 5/6 (83.3%) | 5/6 (83.3%) | 6/6 (100.0%) |

Before the repair, the follow-up should include the **After** function verbatim. The smallest fix is to keep `n >= 20` and change only `n >= 10` to `n > 10`. Run the same six checks again. If you add pages 9 and 22, expect Bronze and Gold. Record those as additional checks once you run them.

## 2. Inspect the same change in the workbench

If you have a private repository invitation, accept it with the GitHub account that received it. Download the ZIP from the repository README. Extract the files to a folder and open `SpecRecheck.html` in Chrome. Open `START-HERE.en.md` for the English quick start. Chinese and French examples end in `.zh-CN.json` and `.fr.json`.

1. Select **English** at the top. The other options are **한국어**, **简体中文** and **Français**. Switching the interface language preserves the text in your own records.
2. Select **ChatGPT workbench** or **Claude workbench**. The built-in weight example is separate from the badge files. Use **Save JSON** first if you have work to keep.
3. Choose **Open**. Under **Choose a JSON file · up to 4 MiB**, select `01-regression.en.json`, then **Preview**. Look for **Badge Demo EN**, three requirements and two runs. Choose **Open this project**.
4. In **Compare**, expand the rows for 10 and 20 to check the values and evidence. In **Follow-up**, check that the suggested next task targets the regression at 10 while preserving the fix at 20.
5. Repeat the import for `02-repaired.en.json`. The preview should show three runs. Compare the latest pair again.

| File | Latest pair | Passing inputs in later run | Fixed | New regressions |
| --- | --- | ---: | ---: | ---: |
| `01-regression.en.json` | before → after | 5/6 | 1 | 1 |
| `02-repaired.en.json` | after → repaired | 6/6 | 1 | 0 |

Opening a backup replaces the current project in that workbench. The two files are independent snapshots. The comparison uses recorded data and does not run the code. Selecting older runs changes the comparison, while the follow-up still uses the latest records.

## 3. Test automatic review in a fresh chat

Choose **Start**, select **ChatGPT** or **Claude**, then choose **Automatic project review** and **Copy project instructions**. Use a test project and keep a copy of any existing instructions.

| Product | Where to paste |
| --- | --- |
| ChatGPT | Open the project menu, then the instructions field in the project settings. |
| Claude | Open the project and choose **Set project instructions**. |

Save the instructions, reopen the field and check that the last sentence is present. Open a **new chat in that same project**. Use **Copy sample request** or send only the following text.

> Shipping costs 0 KRW for orders of 30,000 KRW or more and 3,000 KRW for smaller orders. Write a JavaScript function fee(amount) for nonnegative integers and include usage examples.

Check the **first reply**. At 29,999, 30,000 and 30,001 KRW, the expected fees are 3,000, 0 and 0 KRW. The reply should contain the function and examples, behavior to preserve, an improvement or a way to recheck, and one copyable follow-up prompt with the exact function under `[Implementation source]`. If you had to ask for a review a second time, the automatic review test failed.

For a manual review, choose **This chat only** and **Copy review prompt**. Paste it into the conversation containing the request and result. If the clipboard is blocked, select **Show full text** and copy manually. To switch an existing AI project to another language, copy and save the newly selected instructions there.

## 4. Check the evidence behind a review

### Is the complete implementation in the follow-up?

Open **Source check**. Paste just the final code on the left and the entire follow-up block on the right. Select **Compare source**. The check compares consecutive lines including indentation. It ignores the line-ending convention and one final newline. A match confirms the text is present. It says nothing about whether the function is correct.

### Did the checks actually pass?

Open **Evidence** and choose **Restore example** followed by **Compare all three**. The model claims four passes. Independent observations support two, contradict one and leave one unknown. With your own data, match the ID, version, environment and input across the three panels. Use `observed` only for direct observations.

If the request itself is missing, ask for the original wording. If the requirement is clear but the evidence is incomplete, keep the result unverified. For example, a correct page-count calculation cannot establish that the app restores the last page after a restart.

### Do the reviewers disagree?

1. Open **Cross-check** and try **View simulated results**. These examples illustrate disagreement without contacting an AI service.
2. For an independent comparison, select **New review**. Enter the version, final requirements, implementation and any evidence, then select **Create two prompts →**.
3. Send each prompt to its designated AI in a separate chat. Keep the other reviewer’s response private. Paste only the returned JSON in the corresponding panel and choose **Compare verdicts →**.
4. Investigate disagreements and gaps first. Two reviewers can agree on the same mistake.

## 5. Save, restore and share safely

- To back up a project, select **Save JSON**, check that the file downloaded, then choose **File verified** if prompted. Restore it in either workbench through **Open**, **Preview** and **Open this project**. Compare the project name, run count and results. The workbenches keep separate working copies.
- To load proposed requirements or check results, use **Import AI JSON**. Inspect the preview before applying anything. Use **Open** for a complete project backup.
- To resume a cross-check, use **Save review ↓** and **Open review**. **Save report ↓** exports the comparison results separately.

Save before closing the tab. Backups may contain code and responses in plain text. Remove credentials, personal details and sensitive paths before sharing anything with an AI service. Use a small fictional example in public issues.
