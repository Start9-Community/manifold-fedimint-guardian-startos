# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't exclude the live guardian databases from backups in favour of `db_checkpoints`**: upstream supports restoring only a complete data root, and StartOS backs up with the service stopped.
- **Direct iroh paths for more seats come from raising `irohPortCount` in `startos/utils.ts`** — seat ordinals are never reused, so only a package update extends the range.
- **`/media/startos/volumes/main` in `startos/utils.ts` is the container runtime's mount of the volume**, not the host path seen over SSH; don't "correct" it.
