---
name: new-lesson
description: Make a new Rounding Errors lesson about 1 Claude Code feature, from documentation research to a checked draft
argument-hint: "[the Claude Code feature, e.g. output styles]"
disable-model-invocation: true
---

Make a lesson about this Claude Code feature: $ARGUMENTS

State when this skill was invoked:
- Newest lesson file: !`ls src/content/lessons | tail -1`
- Installed Claude Code: !`claude --version`
- Uncommitted files: !`git status --short | wc -l`

The new lesson takes the next number after the newest file. The version above is the lesson's `checkedOn.claudeCode`. Read .claude/rules/lessons.md (the lesson template and the lesson evidence rules) before starting. The lesson's brief has the same shape as [brief-template.md](brief-template.md) in this folder.

1. Decide with the human whether the repo already uses the feature. If it does not, agree what the smallest real use here would be, and build it first: a lesson shows files that exist. Say in the brief that it was built for the lesson, with the date.
2. Research. Launch the claude-code-guide agent at medium effort for the 5 to 8 facts the lesson stands on, each with a verbatim quote and the page URL, plus the changelog lines on the feature. Ask for UNVERIFIED on anything it could not find on a fetched page. Take changelog lines from the raw file, not from a summary: summaries cut them short.
3. Write the brief to reports/lessons/<date>-<NNN>-brief.md from brief-template.md: the documentation facts as quoted, this repo's facts as you read them in the files today, the verdict and its `simpler` line. The verdict is the honest one: `earns its keep` only with something recorded that it saved. Propose it to the human; they decide.
4. Launch the lesson-drafter agent with the brief's path and the lesson's file name.
5. Launch the lesson-checker agent on the draft. Fix every NOT SUPPORTED claim in the lesson, and cut or source every UNCHECKED one. A wrong fact that came from the brief is fixed in the brief too.
6. If the lesson changes what an earlier lesson says about this repo, add an `updates` entry to the earlier lesson (date, 1 sentence, the new lesson's number). Do not rewrite the earlier lesson's body.
7. If the feature has no row in the table on /stack, add it to `features` in src/data/stack.mjs, and take it out of `unused` if it is there. A new tool needs its entry in src/data/methodology.mjs.
8. Run `npm run build`. It runs the house-rule and methodology checks first and fails on a blocking one.
9. Report the lesson's verdict, what the checker found and what was fixed. Commit and publish nothing until the human says "commit and push".
