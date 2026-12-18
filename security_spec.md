# Security Specification & Dirty Dozen Audit

## 1. Data Invariants
1. **Store Ownership**: Every `/stores/{storeId}` document must carry `ownerId == request.auth.uid`, valid `storeType` (`supermarket` | `maligai`), bounded strings, and server timestamps (`request.time`).
2. **Master Gate on Store Subcollections**: Every `/stores/{storeId}/gaps/{gapId}` and `/stores/{storeId}/fast_bills/{billId}` document must verify via `get()` that the parent `/stores/{storeId}` exists and belongs to `request.auth.uid`, and that `data.storeId == storeId` and `data.ownerId == request.auth.uid`.
3. **Strict User Isolation on Learning Progress & Saved Items**: Every `/users/{userId}/learning_progress/{moduleId}`, `/users/{userId}/saved_articles/{articleId}`, and `/users/{userId}/saved_notes/{noteId}` document is readable and writable only when `request.auth.uid == userId` and `ownerId == userId` (with path/ID match for progress and saved articles).
4. **Verified Auth & Immutable Identity**: All writes require `request.auth != null` and `request.auth.token.email_verified == true`. `ownerId`, `storeId`, and `createdAt` cannot be mutated after creation.
5. **No Shadow Fields**: `keys().hasAll(...)` and `keys().hasOnly(...)` on create, and `affectedKeys().hasOnly(...)` on update, reject extra or unvalidated keys.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Store Read/Write**: `GET /stores/store-1` or `CREATE /stores/store-1` with `auth: null`.
2. **Unverified Email Spoof**: `CREATE /stores/store-1` with `auth: { uid: 'u1', token: { email_verified: false } }`.
3. **Cross-Tenant Store Hijack**: User `u2` attempts `CREATE` or `UPDATE` on `/stores/store-1` owned by `u1`, or sets `ownerId: 'u1'`.
4. **ID Poisoning**: `CREATE /stores/../../../evil$$id` or a 200-character ID failing `^[a-zA-Z0-9_\-]+$`.
5. **Shadow Field Injection**: `CREATE /stores/store-1` with valid fields plus `isAdmin: true`.
6. **Client Timestamp Forgery**: `CREATE /stores/store-1` with `createdAt` set to a past client timestamp instead of `request.time`.
7. **Orphaned Gap Creation**: User `u1` creates `/stores/nonexistent/gaps/g1` where parent store does not exist or belongs to `u2`.
8. **Store ID Mismatch in Subcollection**: `CREATE /stores/store-1/gaps/g1` with `storeId: 'store-2'`.
9. **Immutable Field Mutation**: `UPDATE /stores/store-1/gaps/g1` changing `ownerId`, `storeId`, or `createdAt`.
10. **Invalid Enum Injection**: `CREATE /stores/store-1/gaps/g1` with `status: 'hacked'` or `category: 'unknown'`.
11. **Value Poisoning / Resource Exhaustion**: `UPDATE /stores/store-1/gaps/g1` setting `notes` to a 5,000-character string (`> 600`).
12. **Blanket List Scraping**: User `u2` runs `LIST /stores` without filtering by `ownerId == 'u2'`, or tries `LIST /users/u1/learning_progress`.
