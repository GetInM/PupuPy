# Security Specification: PupuPy Zero-Trust ABAC

## 1. Data Invariants
1. A learner may never escalate their role to `ADMIN` on user creation or profile update.
2. A learner may never write to `/tracks`, `/levels`, or curriculum metadata.
3. A learner may only view and mutate their own `/progress` and `/quiz_attempts` records.
4. Subscriptions and transactions may only be modified by administrators or server-side webhooks.
5. All document ID path variables must satisfy `isValidId()` (<= 128 characters, matching `^[a-zA-Z0-9_\-]+$`).

## 2. The Dirty Dozen Payloads (Rejection Matrix)
1. **Admin Escalation on Create**: `{ id: "user_123", email: "hacker@evil.com", role: "ADMIN" }` -> REJECTED (Role self-assignment forbidden)
2. **Admin Escalation on Update**: `{ role: "ADMIN" }` diff -> REJECTED (Role modification forbidden for non-admins)
3. **Ghost Field Poisoning**: `{ id: "p1", userId: "u1", status: "COMPLETED", shadowKey: "evil" }` -> REJECTED (Strict key checking)
4. **Impersonated Progress Record**: `{ id: "p2", userId: "victim_uid", lessonId: "l1", status: "COMPLETED" }` where `auth.uid == "attacker_uid"` -> REJECTED
5. **Junk ID Path Attack**: Path ID of 2KB string -> REJECTED (`isValidId` size and regex check)
6. **Negative XP / Tampered Metrics**: Attempt to set negative XP or float strings -> REJECTED
7. **Syllabus Vandalism**: Unauthenticated or learner write to `/tracks/html` -> REJECTED
8. **Subscription Self-Grant**: Learner creating an active `LIFETIME` subscription in `/subscriptions` -> REJECTED
9. **Transaction State Modification**: Learner flipping transaction status from `PENDING` to `SUCCESS` -> REJECTED
10. **PII Scraping via Blanket List**: Querying `/users` without scoping to `auth.uid` -> REJECTED
11. **Cross-Tenant Quiz Tampering**: Creating a quiz attempt with another user's `userId` -> REJECTED
12. **Unverified Email Spoof**: Attempt to impersonate admin email without verified token -> REJECTED
