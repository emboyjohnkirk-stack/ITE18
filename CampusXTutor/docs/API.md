# Peer-to-Peer Tutoring API (Laravel 12 + Sanctum)

- Base URL: `/api`
- Auth: Bearer token from `/api/login` or `/api/register`
- Content-Type: `application/json`

## Auth
- `POST /api/register`  
  Body: `{ "type":"tutor|student","name":"...","email":"...","password":"...","password_confirmation":"..." }`  
  201 → `{ message, type, user, token }`
- `POST /api/login`  
  Body: `{ "type":"tutor|student","email":"...","password":"..." }`  
  200 → `{ message, type, user, token }`
- `POST /api/logout` (auth)  
  200 → `{ message:"Logged out" }`

## Tutors
- `GET /api/tutors` (auth) – list with services
- `GET /api/tutors/{id}` – show
- `POST /api/tutors` – create `{ name,email,password }`
- `PUT /api/tutors/{id}` – update any of above
- `DELETE /api/tutors/{id}` – 204

## Students
Same pattern as Tutors: `/api/students`

## Services
- `GET /api/services` – list with tutor
- `GET /api/services/{id}`
- `POST /api/services` – `{ tutor_id, service_name, description?, availability, rate }`
- `PUT /api/services/{id}` – partial update
- `DELETE /api/services/{id}` – 204

## Sessions
- `GET /api/sessions` – includes student, tutor, service, payment
- `GET /api/sessions/{id}` – includes feedback
- `POST /api/sessions` – `{ student_id, tutor_id, service_id, payment_id, session_date, status }`
- `PUT /api/sessions/{id}` – partial update
- `DELETE /api/sessions/{id}` – 204

## Feedback
- `GET /api/feedback`
- `GET /api/feedback/{id}`
- `POST /api/feedback` – `{ session_id (unique), rating 1-5, comments? }`
- `PUT /api/feedback/{id}` – update rating/comments
- `DELETE /api/feedback/{id}` – 204

## Notifications
- `GET /api/notifications`
- `GET /api/notifications/{id}`
- `POST /api/notifications` – `{ student_id?, tutor_id?, message, is_read? }`
- `PUT /api/notifications/{id}` – update message/is_read
- `DELETE /api/notifications/{id}` – 204

## Payments
- `GET /api/payments`
- `GET /api/payments/{id}`
- `POST /api/payments` – `{ student_id, tutor_id, amount, payment_method, payment_status, payment_date }`
- `PUT /api/payments/{id}` – partial update
- `DELETE /api/payments/{id}` – 204

## Reports (read-only)
- `GET /api/reports` – summary counts, revenue, avg_rating, pending_sessions
- `GET /api/reports/{tutorId}` – tutor-scoped services/sessions/revenue/avg_rating

## Search (read-only)
- `GET /api/search?q=term` – returns tutors with services and matching services

## Security & Validation
- Sanctum Bearer tokens on all protected routes.
- Validation on all create/update inputs (email, unique, exists, numeric, date, min/max, etc.).
- Passwords hashed via `Hash::make`; hidden in responses.
- Foreign keys enforced in migrations with cascade deletes.
- JSON responses with correct HTTP codes (200/201/204/400/401/404/405).

## Sample cURL Flow
```sh
TOKEN=$(curl -s -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"type":"tutor","email":"juan.tutor@example.com","password":"Password123!"}' | jq -r .token)

curl -s -X POST http://localhost:8000/api/services \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tutor_id":1,"service_name":"Geometry","description":"Triangles","availability":"Weeknights","rate":750}'
```

