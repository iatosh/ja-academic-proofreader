# AGENTS.md

Instructions for agents developing this repository. Rules for issues, branches, commits, and releases are in [CONTRIBUTING.md](CONTRIBUTING.md); vocabulary is in [CONTEXT.md](CONTEXT.md). Add a rule here only after a real failure shows it is needed.

## Starting an issue

1. Read the issue and its parent. Check that every issue it is Blocked by is closed; if not, stop and say which.
2. If the issue changes the design (layout of the plugin, the format of the settings, how a 規範 is judged, anything expensive to reverse), present the design and get the user's agreement before writing code.
3. Work on branch `issue-<number>-<slug>` from `main`.

## While working

- Use the terms in CONTEXT.md, and none of the words it lists under _Avoid_.
- Stay inside the issue's Done when and Out of scope. Something else that needs fixing becomes a proposed new issue in your report, not a change.
- Run tools through the npm scripts in `package.json`.
- The text of a 規範 lives in the preset. Read it from the installed package; do not copy it here.
- A change to `SKILL.md` or a 判定の手順 is a change in behaviour. Run the 評価 before and after, and report both results.

## Finishing

1. Run `npm run check` and `npm test`.
2. Check every Done when item and report each one with its result.
3. Enforce a design change in code or a test where one can hold it. Update CONTEXT.md if vocabulary changed. Put the reason and the rejected alternatives in the pull request body.
4. Before every commit, propose the message and let the user choose it. Add no trailers such as `Co-Authored-By`.
5. Open the pull request from the template, with `Closes #<number>` as the first line of the body.

## Never

- Commit secrets or `.env`.
- Commit text from any writing guide that is not public, students' sentences, or messages and test cases copied from them. This repository is public. Write every example and every 評価 text from scratch.
- Change anything on GitHub (create or rename a repository, push, open or merge a pull request, create or edit an issue, change labels or settings) without the user's explicit approval of that specific action.
