# Notes on the export pull request

From Tomás, for whoever reviews S4. I read the issue and skimmed the pull request before leaving. I didn't run anything, so check each one against the code.

- **T1.** The CSV writes every cell as it is. A title or author that starts with `=`, `+`, `-` or `@` is a formula to a spreadsheet.
- **T2.** Books have tags since C1. The export doesn't write them.
- **T3.** In the Markdown table, a title with `*`, `_`, `[` or `<` changes how the row renders. Only `|` is escaped.
- **T4.** `--format` shouldn't be required. Default to `csv`.
- **T5.** A title can carry terminal escape sequences. `shelf export` prints them raw to the terminal.
- **T6.** Export loads the whole shelf into memory before it writes anything. Stream the rows.
