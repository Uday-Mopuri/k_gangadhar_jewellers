# K. Gangadhar Jewellers — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny**: All unspecified paths under `/databases/{database}/documents` are denied read and write access (`allow read, write: if false`).
2. **Public Published Catalog Only**: Unauthenticated and non-admin storefront visitors may only `get` or `list` `/ornaments/{ornamentId}` documents where `resource.data.isPublished == true`. Draft/unpublished ornaments are restricted exclusively to verified store admins.
3. **Verified Admin Writes**: Only verified store administrators (`request.auth.token.email_verified == true` AND either a bootstrapped owner email (`mopuriuday777@gmail.com`, `rishikrajkuthuru@gmail.com`) or an existing `/admins/{uid}` document) may create, update, or delete ornaments, or write `/catalogMeta/{metaId}`.
4. **Strict Schema & Volumetric Bounds**: Every ornament write must strictly match the exact allowed keys, types, enums, regex patterns, and length constraints defined in `firebase-blueprint.json`.
5. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) enforces `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
6. **Immutable Identity & Temporal Integrity**: `ownerId` must equal `request.auth.uid` on create and remain unchanged on update. `createdAt` must equal `request.time` on create and remain unchanged on update. `updatedAt` must equal `request.time` on create and update.
7. **Zero Self-Assigned Privilege Escalation**: Users cannot write to `/admins/{adminId}` unless they are the verified bootstrap administrator.
8. **PII Isolation**: No personal customer PII (emails, phone numbers, addresses) is stored in publicly readable collections or `/admins`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated Ornament Create**: Anonymous client attempts `POST /ornaments/kg-s-01` with valid ornament JSON.
2. **Non-Admin Ornament Create**: Authenticated regular customer (`user@example.com`, `email_verified: true`) attempts to create an ornament in `/ornaments/kg-fake-01`.
3. **Unverified Admin Email Spoof**: User with email `mopuriuday777@gmail.com` but `email_verified: false` attempts to create or update an ornament.
4. **Shadow Field Injection (Ghost Field)**: Verified admin sends an ornament payload containing all valid fields plus an extra `"discount": 99` or `"isFeatured": true` key.
5. **Value Poisoning on Update**: Verified admin attempts to update `name` to a 500-character string (exceeding `maxLength: 100`) or `category` to `"diamonds"` (not in enum).
6. **ID Poisoning Attack**: Verified admin attempts to create `/ornaments/../../admin$poison!12345...` with illegal characters or > 128 characters.
7. **Owner Identity Spoofing**: Verified admin attempts to create an ornament with `ownerId: "someone_else_uid"` (not matching `request.auth.uid`) or attempts to mutate `ownerId` during an update.
8. **Timestamp Forgery**: Verified admin sends a backdated client timestamp for `createdAt` or `updatedAt` instead of `request.time`, or attempts to mutate `createdAt` on update.
9. **Unfiltered Catalog Scraping of Drafts**: Unauthenticated visitor runs `list /ornaments` without `where('isPublished', '==', true)` or tries `get /ornaments/draft-piece-01` where `isPublished: false`.
10. **Self-Assigned Admin Escalation**: Regular authenticated user attempts to create `/admins/{theirUid}` with `{ uid: theirUid, role: "admin", createdAt: request.time }`.
11. **Malicious Image URL Injection**: Verified admin attempts to save `imageUrl: "javascript:alert(1)"` or `"http://insecure.example/x.jpg"` violating `^(https://.*|/assets/.*|)$`.
12. **Unauthorized Sentinel Overwrite**: Regular authenticated user attempts to read or overwrite `/catalogMeta/seedStatus` to corrupt initialization state.
