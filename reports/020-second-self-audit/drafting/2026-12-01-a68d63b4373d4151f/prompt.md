Draft exhibit 020 from the verified research brief at:
C:\Users\betan\AppData\Local\Temp\claude\f3020abbf55e06c0\8fd0c5d4-ce08-41bf-b5bd-4da077dd7939\scratchpad\exhibit-020-brief.md

Write it to the repo root as exhibit-020-second-self-audit.md. Read CLAUDE.md and .claude/rules/exhibits.md first and follow them exactly. Exhibit 020 is the second self-audit: mirror the frontmatter shape of src/content/exhibits/010-self-audit.md (same keys, same kind of sources with no url, same disclosure structure), and read 019 as a second voice exemplar.

Constraints:
- Use only the VERIFIED facts in the brief. Nothing from CUT, and nothing from PENDING HUMAN DECISION. On exhibit 011, say only that it went live before its fact-check pass, which the corrections page logged the same day. Give no duration, neither "hours" nor "minutes".
- date: 2026-12-01. This exhibit HAS a chart (stacked bars of first-pass verdicts per exhibit, built separately by the site-builder), so: no chartNote.
- Title: "9 exhibits, 340 claim checks, 4 of them wrong" unless you have a better line in 010's shape. Category: new, "the timestamps were estimates". Tags: ["self-audit"]. Country: "This museum".
- Ledger: put gap: true on exactly 1 row, the timestamps: 8 of the 26 fact-check reports for 011 to 019 are stamped after the commit that contains them. Other rows should carry the first-pass count (340, 276 fully supported, 64 not), the 4 wrong, and the final pass (357 of 375).
- Verdict, exactly 3 rows: Fraud detected (none), Rules broken (1: exhibit 011 went live before the fact-check pass every exhibit requires), Usefulness of the headline figure.
- The central trap: 010 counted checks of mostly published text; 020's first pass counted drafts. Put the 2 counts side by side and state the difference in stage. Never compute or imply a trend in error rates.
- Beats worth keeping, all in the brief:
  - all 4 wrong claims caught in drafts and fixed before publishing;
  - 017's error was a miscount of a phrase in its own source;
  - 0 corrections on 012 to 019;
  - 5 of the log's 15 entries are on exhibit 010, the self-audit;
  - 30 of 35 reports stamped on the hour or at midnight;
  - 8 stamped after their own commit, by 3.6 to 10.0 hours;
  - the fact-checker's instructions ask for an ISO 8601 timestamp, and its 6 tools are listed in its file.
  State the tool point literally, with no inference about intent.
- "Who lied": nobody. There is no institutional act about the timestamps. Describe the instruction and the tool list; do not accuse the agent or the museum.
- Voice: tight deadpan, terminally serious. The literal lines are the funny ones. No em dashes. Numerals for all counts. Body max 500 words, sections from the template only.
- Sources: name each repo file or record the brief uses (the reports folders, git history and the GitHub Actions deploy runs, src/data/corrections.ts, .claude/agents/fact-checker.md, exhibit 010), with what each supports. No url fields. Never Wikipedia.
- Disclosure: drafted with AI (Claude), editorial voice and any surviving errors are the author's, every figure checked against the primary source, which here means the repository's own tracked files and git history. Say that "wrong on the facts" is a reading of the checker's notes, not a field in the reports. Do not write "before publishing" in the disclosure.

The house-rules hook runs when you write the file. The chart rule will warn because the chart isn't wired yet; that's expected. Report: path, word count, title, and your judgment calls.
