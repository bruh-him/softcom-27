# Claude Code task

Branch `core/logic`. Read shared contract v1.0 before branching from the approved main SHA. Timebox the first tested slice to 90 minutes after clone.

- Own `src/core/`, `tests/core/`, and `team/core-handoff.md`. Follow the documented API. Codex owns the shared TypeScript declarations, fixture, dependencies, and lockfile. While waiting for the declarations, develop tests with inline synthetic data and use type-only imports when the shared file is available.
- Implement `readRoutineState`, `completeRoutine`, and `isRoutineDone` in `src/core/routine.ts`. A person can mark a task done once today and see it available again tomorrow. Keep core functions free of browser storage and notification dependencies.
- From the repository root with Node 22.18 or newer, run `node --test tests/core/routine.test.ts`. Cover valid completion and JSON rehydration, duplicate completion, next day rollover, unknown IDs, impossible dates, corrupt or obsolete JSON, and isolation between two synthetic routines.
- Record the implementation SHA, actual command and result, and untested cases in the handoff. Ask the Claude operator before a branch push. Codex integrates the reviewed SHA.
