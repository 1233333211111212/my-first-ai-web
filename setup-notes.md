# Setup Notes — Exercise 1.1

Record date: 30 December 2026 (Asia/Shanghai)

## Tool and account record

| Item | Recorded information |
|---|---|
| Operating system | Windows 11, 64-bit (AMD64); reported version string `Microsoft Windows NT 10.0.26300.0` |
| Agent tool | DeepSeek Harness (DSH) Desktop |
| Tool version | `0.4.0-rc.2` (confirmed from the running Runtime service; the installed executable reports FileVersion `0.4.0-rc.2`) |
| Model | `deepseek-flash` (identified by DSH for this session; the official pricing page lists the current model version as DeepSeek-V4.1-Flash-1214) |
| Access route | DSH Desktop "Log in" route using the student's DeepSeek account; the student completed the phone verification-code sign-in personally. No API key was entered or stored for this exercise. |
| Cost route | Prepaid account balance (pay-as-you-go model usage), not a subscription. The student recharged CNY 50.00. |
| Available quota | No fixed token allowance was recorded for this route. Usage is deducted from the prepaid balance; the remaining balance should be checked on the account/billing page. |
| Budget ceiling for this assignment | CNY 50.00 — the prepaid recharge is the working budget. Spending beyond this amount would require a separate decision by the student. |
| Price source and verification date | DeepSeek official "Models & Pricing" page (Chinese): https://api-docs.deepseek.com/zh-cn/quick_start/pricing/ — checked live on 30 December 2026 |

The course handout (Appendix A, checked 3 October 2026) gives USD reference rates for DeepSeek Flash. Because this account is prepaid in CNY, the live official CNY table below is used for this record. Model prices can change; check the linked page again before relying on these numbers.

## Official CNY price table for `deepseek-flash` (checked 30 December 2026)

All prices are per 1,000,000 tokens.

| Token type | Off-peak (CNY) | Peak (CNY) |
|---|---|---|
| Input, cache hit | 0.02 | 0.04 |
| Input, cache miss | 1.00 | 2.00 |
| Output | 4.00 | 8.00 |

Peak hours are Beijing time, Monday to Friday (excluding Chinese statutory holidays), 09:00–12:00 and 14:00–18:00. All other times, including weekends and Chinese statutory holidays, are off-peak. The same official page states that model charges are calculated as token usage multiplied by the unit price and are deducted from the prepaid or granted balance.

## First task: files and how to open

- Working folder: `homework-01/agent-practice/`
- File created by the agent: `index.html` (one self-contained file; plain HTML, CSS and JavaScript; no frameworks, no external fonts, images, scripts or network requests).
- Opening method: double-click `index.html` to open it in a browser, or open Microsoft Edge and choose File → Open. The page also works offline.

## What I actually checked

Test environment: Microsoft Edge `159.0.4402.78`, local `file://` render of the final `index.html` in a separate headless browser profile, driven through the browser's debugging protocol on 30 December 2026.

1. The page loaded completely. The heading was **"My First AI-Built Page"**.
2. Before any click, the visible message was **"The button has not been clicked yet."**
3. A real mouse click on the button centre changed the visible message to **"It works! You clicked the button and changed this message."** The message box changed from a grey dashed style to a green highlighted style.
4. A second mouse click changed the message to **"You clicked 2 times. The message is still responding!"**
5. The student then opened the practice page personally in Edge, clicked the button and reported that it worked.

The recorded value is the text read back from the live page after each click, not predicted from the source code.

Evidence files:

- `evidence/1.1-working-page-before.png` — initial page before the button is clicked.
- `evidence/1.1-working-page-after-click.png` — page after the first click.
- `evidence/1.1-agent-workspace.jpg` — the DSH agent window showing the conversation, tool activity and workspace environment. No account credentials are visible.

## Division of work

- AI agent: created `index.html`, opened it in Edge, performed the first and second clicks, read back the visible messages and captured the page screenshots.
- Student: chose the DSH login route, completed account sign-in and recharged the account; opened `index.html` in Edge, clicked the button and reported that the page worked.
