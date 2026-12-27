# Architecture

## 1. Proposed high-level architecture

```text
Customer browser
      |
      v
HTML / CSS / JavaScript frontend
      |
      | HTTPS + JSON REST API
      v
Flask application
  |-- authentication and authorization
  |-- product and category services
  |-- cart and order services
  |-- custom request service
  |-- admin operations
  |-- validation and business rules
      |
      v
Database access / repository layer
      |
      v
SQLite (local development) -> PostgreSQL (production)
```

## 2. Architectural principles

- Keep routes/controllers thin; put business rules in service functions.
- Keep database queries out of templates and browser JavaScript.
- The server is authoritative for prices, fees, totals, permissions, and status transitions.
- Use a repository/data-access layer or Flask-SQLAlchemy models so database engines can change with minimal impact.
- Use database migrations for schema changes.
- Keep customer-facing and admin functions clearly separated.
- Do not add microservices for the MVP.

## 3. Suggested application structure

```text
campus-delivery/
├── app/
│   ├── __init__.py
│   ├── config.py
│   ├── extensions.py
│   ├── models/
│   ├── routes/
│   │   ├── public.py
│   │   ├── products.py
│   │   ├── orders.py
│   │   ├── requests.py
│   │   └── admin.py
│   ├── services/
│   ├── templates/
│   └── static/
│       ├── css/
│       ├── js/
│       └── images/
├── migrations/
├── tests/
├── docs/
├── instance/              # local-only data; do not commit
├── .env.example
├── .gitignore
├── requirements.txt
└── run.py
```

This is a target structure, not a requirement to create every file immediately. Add files when the corresponding feature begins.

## 4. Security boundaries

- Public users may read active product data and submit validated orders/requests.
- Only authenticated, authorized admins may manage products, view full order details, or change order status.
- Customer order lookup must use an unguessable reference or secure verification; sequential order IDs alone are not sufficient.
- Restrict and validate image uploads (type, size, filename); store safely and do not execute uploaded files.
- Apply CSRF protection to browser form actions.
- Rate-limit login and other abuse-prone endpoints before public launch.
- Use secure session cookies and HTTPS in production.
- Never store card details or payment credentials.

## 5. Deployment direction

- Local development first.
- Shared test/staging environment second.
- Production deployment only after the launch checklist is complete.
- Choose hosting after checking current free-tier limits, data region, uptime, backup support, and whether the provider permits the intended commercial use. Do not assume free hosting is suitable for a real business.
