# Exercise 1.2 — AI-assisted Git and GitHub record

Date: 30 December 2026 (Asia/Shanghai)

## 1. Links and scope

- GitHub account: `1233333211111212`
- Repository (public): https://github.com/1233333211111212/my-first-ai-web
- Local working copy: `homework-01/my-first-ai-web` inside the DSH workspace
- Visibility: **public**. The student confirmed "我同意仓库公开" before the repository was created.
- Pull request #1: https://github.com/1233333211111212/my-first-ai-web/pull/1 — **MERGED**
- Merge time reported by GitHub: `2026-12-30T11:44:29Z` (19:44 Beijing time)
- Merge method: merge commit (`gh pr merge 1 --merge`)

The repository contains only the practice page, documentation and non-sensitive screenshots. No password, API key, one-time code, token or private configuration directory is included in the repository.

## 2. Tools and authentication

| Item | Value |
|---|---|
| Git | `git version 2.56.1.windows.2` (official Git for Windows release, portable copy extracted into the DSH workspace) |
| GitHub CLI | `gh version 2.108.0 (2026-12-16)` (official release, portable copy in the workspace) |
| GitHub integration | GitHub CLI authenticated for `github.com` over HTTPS using GitHub's browser/device sign-in flow |
| Who signed in | The student personally completed the GitHub account sign-in and the device authorization in a dedicated Edge window. The AI did not type or receive the password, email code or token. |
| Saved login check | `gh auth status` reported: logged in to `github.com` account `1233333211111212` (keyring), active account true, protocol https, token scopes `gist`, `read:org`, `repo`. Token value was masked and is not reproduced here. |
| Git credential helper | Repository-local config: `credential.https://github.com.helper = !gh auth git-credential` |
| Commit author identity | Repository-local `user.name = 1233333211111212`; `user.email = 375553338+1233333211111212@users.noreply.github.com` (GitHub noreply address) |

## 3. Repository and commit evidence

| Step | Git ref / event | Commit ID | What it contains |
|---|---|---|---|
| Repository created | GitHub `Initial commit` on `main` | `06570d1632fb2f958c7a4290bcdf92ec00b5190e` | GitHub's generated README |
| First reviewed commit | `main` — "Add practice page, setup notes and evidence" | `f2b7a62a34dc9d8e5c7d9810fc127ff85ac237f7` | `index.html`, `README.md`, `setup-notes.md`, 3 Exercise 1.1 screenshots |
| Feature branch commit | `feature/reset-button` — "Add reset button to practice page" | `deb8e9bb386c69a09cab983cc7e6bfb740ddb100` | Reset button in `index.html`, updated README control text, reset screenshot |
| Pull request merged | PR #1 `feature/reset-button` → `main` | Merge commit `1be9a3b7fb05fb3526d2e15ccdf59fc9421e0387` | Merge of the reviewed feature into `main` |

GitHub API verification after the merge:

```text
PR #1: state = MERGED
mergeCommit.oid = 1be9a3b7fb05fb3526d2e15ccdf59fc9421e0387
mergedAt = 2026-12-30T11:44:29Z
mergedBy.login = 1233333211111212
changedFiles = 3
base = main, head = feature/reset-button
```

## 4. First commit review and push

Before committing, `git status --short --branch` showed only:

```text
 M README.md
?? evidence/
?? index.html
?? setup-notes.md
```

The file list and README diff were shown to the student. The student reviewed them and selected **"批准 commit 和 push"**. The AI then staged only the approved files:

```text
M  README.md
A  evidence/1.1-agent-workspace.jpg
A  evidence/1.1-working-page-after-click.png
A  evidence/1.1-working-page-before.png
A  index.html
A  setup-notes.md
```

Commit result:

```text
[main f2b7a62] Add practice page, setup notes and evidence
 6 files changed, 239 insertions(+), 1 deletion(-)
```

Push result: `06570d1..f2b7a62  main -> main`. After the push, `git ls-remote origin refs/heads/main` and the GitHub API both returned `f2b7a62a34dc9d8e5c7d9810fc127ff85ac237f7`, and the remote tree listed `README.md`, `evidence`, `index.html`, `setup-notes.md`.

## 5. Feature branch, PR and merge

- Branch created from the verified `main` at `f2b7a62`: `git switch -c feature/reset-button`.
- Feature added: a visible **"Reset message"** button. Clicking it returns the original message text, removes the highlighted "changed" style and resets the internal click count to zero.
- Tested on the branch before committing. The student approved the changed-file list, then the AI staged only `index.html`, `README.md` and `evidence/1.2-reset-feature-after-reset.png`.
- Branch commit: `[feature/reset-button deb8e9b] Add reset button to practice page` (3 files changed, 35 insertions, 2 deletions).
- Push: `feature/reset-button -> origin/feature/reset-button` (new branch), commit `deb8e9bb386c69a09cab983cc7e6bfb740ddb100`.
- PR created: `gh pr create --base main --head feature/reset-button` → https://github.com/1233333211111212/my-first-ai-web/pull/1
- State before merge: OPEN, MERGEABLE, 3 changed files. `main` was still `f2b7a62`; the feature was not on `main` before review.
- Student reviewed the PR summary and explicitly approved: **"我已审核，批准合并 PR #1"**.
- Merge executed only after that approval: `gh pr merge 1 --merge`. GitHub reported state MERGED with merge commit `1be9a3b`.

## 6. Local-update evidence (pull into local main)

After the merge, the local `main` was still at `f2b7a62`. The working tree was clean. On `main`, the AI ran:

```text
git pull --ff-only origin main
```

Result (actual output):

```text
From https://github.com/1233333211111212/my-first-ai-web
 * branch            main       -> FETCH_HEAD
   f2b7a62..1be9a3b  main       -> origin/main
Updating f2b7a62..1be9a3b
Fast-forward
 README.md                                  |   2 +-
 evidence/1.2-reset-feature-after-reset.png | Bin 0 -> 194484 bytes
 index.html                                 |  35 ++++++++++++++++++++++++++++-
 3 files changed, 35 insertions(+), 2 deletions(-)
```

Verification after pulling:

```text
$ git rev-parse HEAD
1be9a3b7fb05fb3526d2e15ccdf59fc9421e0387
$ git rev-parse origin/main
1be9a3b7fb05fb3526d2e15ccdf59fc9421e0387
$ git status --short --branch
## main...origin/main
$ git merge-base --is-ancestor deb8e9bb386c69a09cab983cc7e6bfb740ddb100 HEAD
(exit code 0)
```

So the local `main`, the fetched remote-tracking `origin/main`, and GitHub's merged `main` all point to the same merge commit, and the feature commit is provably an ancestor of local `main`.

```text
*   1be9a3b (HEAD -> main, origin/main, origin/HEAD) Merge pull request #1 from 1233333211111212/feature/reset-button
|\
| * deb8e9b (origin/feature/reset-button, feature/reset-button) Add reset button to practice page
|/
* f2b7a62 Add practice page, setup notes and evidence
* 06570d1 Initial commit
```

## 7. One prompt → execution → check record

**Working request for this feature (approved by the student):**

> From an up-to-date `main`, create `feature/reset-button`. Add a visible Reset message button that restores the original message and click count. Check it and show the diff. Keep `main` unchanged until I review; after I approve the changed files, commit and push this feature branch. Open a PR into `main` with the change and the checks actually run, and do not merge until I approve.

**What the agent actually executed:**

1. `git switch -c feature/reset-button` and started from `main` at `f2b7a62`, which was verified equal to remote `main` (no direct edits to `main`).
2. Edited `index.html` (reset button, CSS and reset handler) and `README.md`; added the reset screenshot.
3. Ran the real browser test described below.
4. After the student approved the changed files, ran `git add` on exactly those files, `git commit -m "Add reset button to practice page"` (commit `deb8e9b`), and `git push -u origin feature/reset-button`.
5. Ran `gh pr create --base main --head feature/reset-button` and reported PR #1 URL and state.
6. The student said they had reviewed and approved the merge. The AI then ran `gh pr merge 1 --merge` and confirmed GitHub reported MERGED.
7. Switched to local `main`, ran `git pull --ff-only origin main`, and compared commit IDs as shown above.

**What was actually checked for the feature:**

Test environment: Microsoft Edge `159.0.4402.78` (headless local render of the branch's `index.html`), real mouse press/release events on the rendered buttons; text and classes read back from the live page, plus a screenshot after Reset.

| Step | Visible message after the action | "changed" style |
|---|---|---|
| Fresh page load | "The button has not been clicked yet." | false |
| Click Change once | "It works! You clicked the button and changed this message." | true |
| Click Change a second time | "You clicked 2 times. The message is still responding!" | true |
| Click Reset | "The button has not been clicked yet." | false |
| Click Reset again while already reset | "The button has not been clicked yet." | false |
| Click Change after Reset | "It works! You clicked the button and changed this message." | true |

The reset screenshot is saved at `evidence/1.2-reset-feature-after-reset.png`.

**What the student personally verified:** the student opened the Exercise 1.1 practice page in Edge, clicked the change button and reported that it worked; reviewed and approved the first commit's file list, the feature branch changes, and the merge of PR #1.

## 8. Commit, push and pull in one sentence each

- **Commit:** Save the staged changes as a new version snapshot with a message in the local repository's history.
- **Push:** Upload the commits that already exist on the local branch to the remote repository on GitHub.
- **Pull:** Download new commits from the remote repository and integrate them into the current local branch.

## 9. AI role and student role

- **AI (DSH agent):** checked Git/gh, translated the approved plan into Git and GitHub commands, edited the page, ran the real-browser checks, summarized diffs and actual results, and did not claim success from a plan alone.
- **Student:** created the GitHub account and completed sign-in/authorization personally; confirmed public visibility; reviewed the file list, feature changes and PR; explicitly approved commit/push, feature-branch push/PR creation and the merge. The AI did not receive the student's GitHub password, email code or token.
