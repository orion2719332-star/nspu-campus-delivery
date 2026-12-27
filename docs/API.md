# API Contract — Initial Draft

API routes are proposals. Confirm request/response schemas before implementation. Use JSON for API responses and consistent error formats.

## Public endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | List active products; support category/search filters |
| GET | `/api/products/<id>` | Product details |
| GET | `/api/categories` | Active categories |
| POST | `/api/orders` | Submit a cart order |
| POST | `/api/custom-requests` | Submit a custom item request |
| GET | `/api/orders/lookup` | Securely look up an order using a reference plus verification |

## Admin endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/admin/login` | Admin login |
| POST | `/api/admin/logout` | Admin logout |
| GET | `/api/admin/orders` | List orders |
| GET | `/api/admin/orders/<id>` | Order details |
| PATCH | `/api/admin/orders/<id>/status` | Update order status |
| GET/POST | `/api/admin/products` | List/create products |
| PATCH | `/api/admin/products/<id>` | Update/deactivate product |
| GET | `/api/admin/custom-requests` | List custom requests |
| PATCH | `/api/admin/custom-requests/<id>/quote` | Set quote |
| PATCH | `/api/admin/custom-requests/<id>/status` | Update request status |

## API rules

- Admin endpoints require authenticated admin authorization.
- Validate input types, lengths, quantities, prices, and allowed status values.
- Never accept a client-supplied total as authoritative.
- Return appropriate HTTP status codes.
- Do not return password hashes, secrets, or unrelated customer personal data.
- Add pagination to admin lists.
- Document each implemented endpoint with examples and tests.
