# NSPU Campus Delivery

**Internal project name:** NSPU Campus Delivery  
**Target:** NayPyiTaw State Polytechnic University (NSPU)  
**Initial service area:** University campus only  
**Project type:** Real-world campus shopping and delivery service  
**Status:** Phase 1 — Planning and foundation

## 1. What we are building

A responsive website that lets NSPU students request or order items and receive delivery at agreed locations inside the university campus.

The first release will support two ordering paths:

1. **Browse & Buy:** Customers choose products listed by the service.
2. **Request Anything:** Customers describe an item that is not listed. The operator confirms availability, price, and delivery fee before the customer commits.

## 2. MVP scope

- Public home page and service information
- Product categories, product list, product details
- Shopping cart and checkout
- Custom item request
- Customer contact and campus delivery-point details
- Admin login
- Admin product and category management
- Admin order and custom-request management
- Manual price confirmation for custom requests
- Order status updates and customer order lookup
- Basic operational reporting

## 3. Out of scope for the first release

- Delivery outside the NSPU campus
- Multiple university support
- Native Android/iOS application
- Live GPS courier tracking
- Automated payment gateway
- AI recommendations
- Multi-vendor marketplace

## 4. Proposed technology

- Frontend: HTML, CSS, vanilla JavaScript
- Backend: Python + Flask
- Development database: SQLite
- Production database: PostgreSQL (before public launch)
- Version control: Git + GitHub
- Tests: pytest and manual browser/API checks

The initial architecture should keep database access behind a data/service layer so that moving from SQLite to PostgreSQL does not require rewriting business logic.

## 5. Local setup

Setup instructions will be added during Phase 2 after the team confirms its development machines and Python versions.

## 6. Project documents

Read these in order:

1. `docs/PROJECT_SPEC.md`
2. `docs/ARCHITECTURE.md`
3. `docs/DATABASE.md`
4. `docs/API.md`
5. `docs/TEAM_WORKFLOW.md`
6. `docs/AI_RULES.md`
7. `docs/TASKS.md`
8. `docs/DECISIONS.md`
9. `docs/RISKS.md`
10. `docs/CHANGELOG.md`

## 7. Important launch condition

This repository is a planning foundation, not a live ordering service. Do not accept real customer orders until the team has tested the complete workflow, secured admin access, configured backups, published clear pricing/refund rules, and confirmed campus delivery permissions and practical delivery arrangements.
