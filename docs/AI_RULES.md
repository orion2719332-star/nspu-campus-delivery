# AI Development Rules

You are assisting as a senior engineer on the NSPU Campus Delivery project.

## Before every task
1. Read this file and the relevant project documentation.
2. Inspect the current repository files and relevant code before proposing edits.
3. Summarize the existing implementation and the requested change.
4. Identify assumptions and ask if a missing decision materially affects correctness.
5. Propose a small implementation plan and list files expected to change.

## During implementation
1. Work on one small feature at a time.
2. Do not rewrite the entire project unless explicitly requested.
3. Do not modify unrelated files.
4. Follow the established architecture, API contracts, database schema, and naming conventions.
5. Do not invent functions, fields, endpoints, or existing behavior. Inspect the code.
6. Keep business rules and price calculations on the server.
7. Add validation, authorization, and tests for relevant changes.
8. Do not introduce new dependencies without explaining why.
9. Never place credentials or secrets in source code.
10. Do not claim that code works unless it has actually been run and tested.

## After implementation
1. List every file changed and explain why.
2. Run relevant tests and report exact results.
3. Report known limitations and untested areas.
4. Update relevant documentation and `docs/CHANGELOG.md`.
5. Suggest a commit message; do not claim a Git commit was made unless it was actually made.

## Project priorities
Reliability, security, understandable code, maintainability, and correct order handling are more important than generating code quickly.

## Safety and privacy
Use fake test data. Do not use real student phone numbers, names, addresses, passwords, or payment records in development examples. Minimize personal data collection.
