# D-0007: the store stays one JSON file per shelf

Date: 2026-11-17. Decided by: Lena and Tomás.

**Decision.** A shelf is saved as one JSON file, written whole on every change.

**Why.** Clubs copy the file by hand to share a shelf. A database would break that.

**Rejected.** SQLite: faster for big shelves, but nobody has a shelf over 2,000 books.

**Revisit when.** A club reports a shelf that takes more than a second to save.
