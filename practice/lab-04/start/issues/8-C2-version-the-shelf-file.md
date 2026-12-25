# #8 C2: Version the shelf file format

State: open. Assignee: Tomás Ferrer. Labels: storage. Branch: c2-file-version.

### Problem

The shelf file is a bare JSON list with no version. The first time the format changes, the program can't tell an old file from a new one, and an older copy of `shelf` could misread or overwrite a newer file without noticing.

### Acceptance criteria

- [ ] Every save writes a JSON object, `{"version": 2, "books": [...]}`, where `books` holds the same book objects the file holds today.
- [ ] A version 1 file (a bare JSON list) still loads. Reading doesn't rewrite it: after `shelf list`, the file is byte-for-byte unchanged. The next command that saves writes version 2.
- [ ] A file with a version this program doesn't know, such as `{"version": 99, "books": []}`, makes every command exit with code 1 and print `shelf: error: unsupported shelf file version 99` to stderr. The file is not modified.
- [ ] The current version is one named constant, `SCHEMA_VERSION`, defined in `shelf/models.py` next to `Book`, so whoever changes the book fields sees it.
- [ ] A test pins the stored fields of a book for each schema version. Adding or removing a `Book` field without bumping `SCHEMA_VERSION` makes the suite fail.
- [ ] A test loads a version 1 fixture file, written exactly as the current program writes it, saves, and checks that the result is version 2 with the same books.
- [ ] `python -m unittest` passes.

### Likely touches

- `shelf/store.py` (`Store.load`, `Store.save`, the migration from version 1, an error for unknown versions based on `ShelfError`)
- `shelf/models.py` (`SCHEMA_VERSION`)
- `tests/test_store.py`, and a version 1 fixture file under `tests/`

### Out of scope

- Backups of old files, a `shelf migrate` command, downgrading a file to version 1.
