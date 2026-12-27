# Database Design — Initial Draft

This is a logical starting point. Confirm fields and relationships before implementing migrations.

## Core tables

### users
- id (primary key)
- full_name
- phone
- password_hash (only if customer accounts are enabled)
- created_at
- is_active

### admins
- id (primary key)
- username
- password_hash
- role
- is_active
- created_at
- last_login_at

### categories
- id
- name
- description
- is_active
- sort_order

### products
- id
- category_id (foreign key)
- name
- description
- image_path
- selling_price
- stock_quantity (nullable if not inventory-managed)
- is_active
- created_at
- updated_at

### orders
- id
- public_reference (unguessable unique reference)
- customer_name
- customer_phone
- campus_handoff_location
- customer_note
- subtotal
- delivery_fee
- service_fee
- total
- status
- created_at
- updated_at

### order_items
- id
- order_id (foreign key)
- product_id (nullable if product is later deactivated/deleted)
- product_name_snapshot
- unit_price_snapshot
- quantity
- line_total

### custom_requests
- id
- customer_name
- customer_phone
- item_name
- description
- image_path (nullable)
- quantity
- budget (nullable)
- campus_handoff_location
- quoted_item_price (nullable)
- quoted_delivery_fee (nullable)
- quoted_service_fee (nullable)
- quote_status
- request_status
- created_at
- updated_at

### order_status_history
- id
- order_id (foreign key)
- old_status
- new_status
- changed_by_admin_id (nullable for system events)
- note
- created_at

### payments
- id
- order_id (foreign key)
- method
- amount
- status
- external_reference (nullable)
- recorded_by_admin_id (nullable)
- created_at

## Important data rules

- Store monetary values as integer minor units (for MMK, integer kyat) or a fixed-precision decimal type; never use floating-point for money.
- Save product name and unit-price snapshots in order_items so old orders remain accurate after product edits.
- Calculate all totals on the server.
- Use explicit status values and validate allowed transitions.
- Do not collect student ID numbers unless a confirmed operational/legal need exists.
- Restrict access to phone numbers and order details.
- Keep payment records separate from order status.
