#!/usr/bin/env bash
# Stop hook: runs the gate when the agent finishes its turn.
cd "$(git rev-parse --show-toplevel)" || exit 0

if ! scripts/gate.sh > /tmp/shelf-gate.log 2>&1; then
  echo "tests FAILED: fix the change, not the check" >&2
  tail -n 6 /tmp/shelf-gate.log >&2
  exit 1
fi

exit 0
