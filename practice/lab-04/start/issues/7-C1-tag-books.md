# #7 C1: Tag books

State: open. Assignee: none. Labels: storage.

### Problem

A status says where a book is in your reading, not what the book is about. You want to group books by topic (`sci-fi`, `work`, `book-club`) and list one group.

### Acceptance criteria

- [ ] `shelf add TITLE AUTHOR --tag sci-fi --tag classics` stores the tags. `--tag` is optional and can be repeated.
- [ ] Tags are stored in lowercase, without surrounding spaces and without duplicates, in the order first given: `--tag Sci-Fi --tag " sci-fi "` stores `["sci-fi"]`.
- [ ] `shelf list` shows a book's tags after the author, in parentheses: `#1 [to-read] Dune by Frank Herbert (sci-fi, classics)`. Books without tags look exactly as before.
- [ ] `shelf list --tag sci-fi` shows only the books with that tag, ignoring case. If `shelf list --status` (S1) already exists when you start, the two filters combine: a book must match both.
- [ ] Each book in the shelf file has its tags as a list of strings.
- [ ] Shelf files written before this change, without tags, still load. Their books have no tags.
- [ ] `python -m unittest` passes, including the test in `tests/test_store.py` that pins the stored fields of a book, updated for `tags`.

### Likely touches

- `shelf/models.py` (a `tags` field, and the tags in the book line)
- `shelf/store.py` (`Store.add` accepts tags)
- `shelf/commands/add.py` and `shelf/commands/list_books.py`
- `tests/test_store.py` and `tests/test_cli.py`

### Out of scope

- Tagging books that are already on the shelf, renaming or removing tags.
- Tags in `shelf export` or `shelf search`.
