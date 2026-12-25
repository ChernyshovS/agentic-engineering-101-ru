---
id: D-0001
title: C1 (tags) merges before C2 (file version)
status: accepted
decided_on: 2026-11-25
---

# D-0001 C1 (tags) merges before C2 (file version)

## Context
C1 adds tags to every book. C2 puts a version in the shelf file. Both change
the stored fields of a book, which `tests/test_store.py` pins exactly, so
whichever merges second has to adapt.

## Options considered
- C1 first: tags ship sooner, and C2's version 2 includes tags from day one.
- C2 first: the file gets a version before anything else changes, and C1
  becomes version 3 with its own migration.

## Decision
C1 first. The book club wants tags, and one version with tags means less code.

## Consequences
- C2 rebases on main after C1 merges. Version 2 includes `tags`.
- C2's version 1 migration gives old books an empty tag list.
