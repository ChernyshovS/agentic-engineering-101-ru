# D-0008: dates are ISO 8601 with no time zone

Date: 2026-11-18. Decided by: Tomás.

**Decision.** Every date Shelf stores or prints is `YYYY-MM-DD`.

**Why.** Goodreads exports mix `2026/03/01` and `03/01/2026`. We normalise on import and never store the original.

**Rejected.** Keeping the original string next to the parsed date: two sources of truth.

**Revisit when.** A club needs the time a book was finished.
