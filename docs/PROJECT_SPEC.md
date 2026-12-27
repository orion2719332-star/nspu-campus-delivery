# Project Specification

## 1. Purpose

Build a reliable, easy-to-use campus shopping and delivery website for students at NayPyiTaw State Polytechnic University (NSPU).

## 2. Problem statement

Students may need stationery, snacks, drinks, personal items, or other permitted goods while on campus. Leaving campus or finding the item may be inconvenient. The service will let students submit orders online and receive items at an agreed campus handoff point.

This problem statement is a working hypothesis. The team must validate it through student interviews before committing money to inventory or launching.

## 3. Users and roles

### Customer
- Browse available products.
- Search and filter products.
- Add/remove/update cart items.
- Submit an order with name, phone number, and campus handoff location.
- Submit a custom item request, optionally with an image.
- View order status using a secure order lookup method.
- Contact the service about an order.

### Admin / Operator
- Sign in securely.
- Create, edit, deactivate products and categories.
- View and process orders.
- Review custom requests.
- Confirm item availability, item price, delivery fee, and final total.
- Update order status and record status history.
- Mark orders cancelled or delivered with a reason/record where appropriate.

### Courier / Delivery operator
For MVP, this may be the same person as the admin. A separate courier account/role is not required until operations justify it.

## 4. Customer journey

### Browse & Buy
1. Customer browses products.
2. Customer adds items to cart.
3. Customer enters contact and campus handoff details.
4. Website displays the order summary and applicable fees.
5. Customer submits the order.
6. Admin reviews and confirms the order.
7. Customer receives confirmation through the contact method chosen by the team.
8. Admin updates progress until delivered or cancelled.

### Request Anything
1. Customer enters item name, description, optional image, quantity, budget (optional), and handoff location.
2. Request is saved with `pending_review` status.
3. Admin checks whether the item can be sourced.
4. Admin enters item price, service/delivery fees, and estimated fulfilment time.
5. Customer accepts or declines the quote through the agreed MVP process.
6. If accepted, the request becomes an order or is linked to an order record.
7. Admin updates fulfilment and delivery status.

Do not treat a custom request as a confirmed purchase until the customer accepts the final quote.

## 5. Functional requirements

- FR-01: Public pages must work on common mobile screen sizes and desktop.
- FR-02: Customers can browse active products and categories.
- FR-03: Customers can search products by name.
- FR-04: Customers can add, update, and remove cart items.
- FR-05: The server must calculate prices and totals; never trust totals sent by the browser.
- FR-06: Customers can submit orders with required contact and campus handoff details.
- FR-07: Customers can submit custom item requests.
- FR-08: Admin authentication is required for all administrative actions.
- FR-09: Admin can create, update, and deactivate products.
- FR-10: Admin can view and process orders and custom requests.
- FR-11: Order status changes must be recorded with timestamp and actor.
- FR-12: Customers can check status without exposing another customer's personal information.
- FR-13: The system must validate all user input on the server.
- FR-14: The system must show clear confirmation and error messages.

## 6. Non-functional requirements

- NFR-01: Mobile-first responsive design.
- NFR-02: Passwords must be stored using a modern password-hashing function provided by a trusted library.
- NFR-03: Secrets must be stored in environment variables, not committed to Git.
- NFR-04: Admin routes must require authorization.
- NFR-05: Use HTTPS in production.
- NFR-06: Keep personal data collection to the minimum needed for fulfilment.
- NFR-07: Maintain database backups before public launch.
- NFR-08: Use readable, modular code and automated tests for critical business rules.
- NFR-09: Provide a clear privacy notice, cancellation/refund policy, and service terms before launch.

## 7. MVP acceptance criteria

The MVP is ready for a controlled pilot only when:
- A customer can place a product order on a phone.
- The server validates the order and calculates totals.
- The order appears in the admin dashboard.
- An admin can confirm, process, and complete/cancel it.
- A customer can safely check the status.
- A custom request can be submitted, quoted, accepted/declined, and fulfilled.
- Unauthorized users cannot access admin functions.
- Critical flows have passing automated tests.
- Backup and restore have been tested.
- The team has confirmed campus delivery permission and handoff arrangements.

## 8. Open questions

Do not guess these; record answers in `DECISIONS.md`:
- Which exact campus buildings/areas are eligible for handoff?
- Are deliveries allowed inside buildings, or only at designated meeting points?
- What are operating days and hours?
- Which products are permitted/prohibited by university rules and applicable law?
- Will the team hold inventory or buy items only after an order?
- Which contact method will be used for confirmations?
- What payment methods are practical and officially supported?
- What are the cancellation, refund, and unavailable-item rules?
- Who is responsible for delivery and customer support?
