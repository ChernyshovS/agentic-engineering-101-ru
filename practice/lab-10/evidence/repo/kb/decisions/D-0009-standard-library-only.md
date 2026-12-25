# D-0009: standard library only

Date: 2026-11-20. Decided by: Lena.

**Decision.** Shelf has no dependencies outside the Python standard library.

**Why.** Clubs install it on old laptops with `pip install .` and no network.

**Rejected.** `click` for the command line: nicer help, but one more thing to install.

**Revisit when.** The command line needs something `argparse` can't do.
