# Team Workflow

## Roles (3–4 people)

1. Team Lead / Architect: scope, decisions, integration, code review.
2. Frontend Developer: responsive pages, browser-side interactions.
3. Backend Developer: Flask routes, services, validation, authentication.
4. Database & QA: schema, migrations, test cases, documentation, test execution.

With three people, combine Team Lead with Database/QA or share QA across the team.

## Git workflow

- `main`: stable, tested code only.
- `develop`: integration branch if the team needs it.
- Feature branches: `feature/product-catalog`, `feature/order-submit`, `fix/cart-total`.
- Do not commit directly to `main`.
- Each feature should have a small pull request.
- At least one teammate reviews changes before merging.
- Run tests before merging.
- Commit messages should describe the change, e.g. `Add product search endpoint`.

## Definition of Done

A task is done only when:
- Acceptance criteria are met.
- Code follows existing architecture and naming conventions.
- Input validation and authorization are included where needed.
- Relevant tests pass.
- No unrelated files or features were changed.
- Documentation is updated.
- A teammate has reviewed the change.

## Collaboration rules

- Assign one owner per task.
- Agree API contracts before frontend/backend integration.
- Avoid two people editing the same file at the same time.
- Share branches and pull requests rather than sending code snippets through chat.
- Never commit `.env`, database files with real customer data, uploaded customer images, or credentials.
