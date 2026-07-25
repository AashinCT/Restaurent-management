# ✅ AUDIT ISSUES CHECKLIST

> **Status:** Pre-Fix Analysis Complete  
> **Action:** Review this checklist before Phase 2  
> **Last Updated:** July 24, 2026

---

## CRITICAL ISSUES (7) - MUST FIX

- [ ] **ISSUE #1: Dual Server Files**
  - [ ] Delete: `server/server-clean.js`
  - [ ] Delete: `server/server-v2.js`
  - [ ] Merge: `server-mock.js` → `server.js`
  - [ ] Test: Authentication works
  - [ ] Test: Database works (when DEMO_MODE=false)

- [ ] **ISSUE #2: Port Configuration Mismatch**
  - [ ] Update: `.env` PORT from 3000 to 3001
  - [ ] Update: `vite.config.js` proxy target to 3001
  - [ ] Verify: All hardcoded URLs use 3001
  - [ ] Test: No port conflicts

- [ ] **ISSUE #3: Backend Routes Not Imported**
  - [ ] Import: `routes/auth.js` in server.js
  - [ ] Import: `routes/foods.js` in server.js
  - [ ] Import: `routes/orders.js` in server.js
  - [ ] Import: `routes/reservations.js` in server.js
  - [ ] Import: `routes/reviews.js` in server.js
  - [ ] Import: `routes/users.js` in server.js
  - [ ] Import: `routes/coupons.js` in server.js
  - [ ] Delete: Inline route code from server.js
  - [ ] Test: All endpoints work

- [ ] **ISSUE #4: MongoDB Connection Bypassed**
  - [ ] Keep: DEMO_MODE for fallback
  - [ ] Fix: Both paths (demo and real)
  - [ ] Add: Graceful fallback to mock if DB fails
  - [ ] Test: Works with DEMO_MODE=true
  - [ ] Test: Works with DEMO_MODE=false (if DB available)

- [ ] **ISSUE #5: Frontend API URL Duplication**
  - [ ] Create: `src/config/api.js` file
  - [ ] Define: Single API_BASE const
  - [ ] Update: `src/context/AuthContext.jsx` to import from config
  - [ ] Update: `src/utils/api.js` to import from config
  - [ ] Remove: Hardcoded URLs from both files
  - [ ] Test: No duplicate definitions

- [ ] **ISSUE #6: Vite Proxy Not Working**
  - [ ] Update: `vite.config.js` target to `http://localhost:3001`
  - [ ] Update: Vite proxy cors configuration
  - [ ] Test: Proxy works in development
  - [ ] Remove: Hardcoded API URLs (use proxy instead)

- [ ] **ISSUE #7: Missing Environment Validation**
  - [ ] Create: Environment validation function
  - [ ] Add: Check for required variables in server startup
  - [ ] Add: Check for API configuration in frontend
  - [ ] Test: Clear error message if vars missing

---

## HIGH SEVERITY ISSUES (8) - IMPORTANT

- [ ] **ISSUE #H1: No Error Handling Middleware**
  - [ ] Create: Centralized error handler
  - [ ] Add: Error type differentiation
  - [ ] Remove: Stack traces from production
  - [ ] Add: Error logging system

- [ ] **ISSUE #H2: No Request Validation Middleware**
  - [ ] Add: `joi` or `zod` dependency
  - [ ] Create: Validation schemas for each route
  - [ ] Create: Validation middleware
  - [ ] Apply: To all routes
  - [ ] Test: Invalid requests rejected

- [ ] **ISSUE #H3: Hardcoded JWT Secret**
  - [ ] Update: Make JWT_SECRET required in .env
  - [ ] Generate: Strong secret (64+ chars)
  - [ ] Test: Fails if JWT_SECRET not set
  - [ ] Document: Secret generation instructions

- [ ] **ISSUE #H4: No CORS Whitelist**
  - [ ] Update: `.env` CORS_ORIGIN to specific URLs
  - [ ] Create: Whitelist array (dev/staging/prod)
  - [ ] Remove: `CORS_ORIGIN=*` from production
  - [ ] Test: Only whitelisted origins work

- [ ] **ISSUE #H5: Password Hashing Inconsistency**
  - [ ] Fix: Mock server password hashing
  - [ ] Use: bcryptjs in both servers
  - [ ] Test: Passwords never stored plaintext
  - [ ] Update: Demo account passwords (hash them)

- [ ] **ISSUE #H6: No Rate Limiting**
  - [ ] Add: `express-rate-limit` to routes
  - [ ] Apply: To auth endpoints (stricter)
  - [ ] Apply: To API endpoints (moderate)
  - [ ] Test: Rate limiting works

- [ ] **ISSUE #H7: No Request Logging**
  - [ ] Add: `winston` or `pino` logger
  - [ ] Log: All requests (method, path, duration)
  - [ ] Log: All errors with context
  - [ ] Setup: Log rotation
  - [ ] Test: Logs appear correctly

- [ ] **ISSUE #H8: No Input Sanitization**
  - [ ] Add: Input sanitization middleware
  - [ ] Sanitize: All text fields
  - [ ] Escape: All HTML outputs
  - [ ] Test: XSS attempts blocked

---

## MEDIUM SEVERITY ISSUES (8) - SHOULD FIX

- [ ] **ISSUE #M1: Inconsistent API Response Format**
  - [ ] Define: Standard response shape
  - [ ] Update: All routes to use standard format
  - [ ] Test: Consistent responses
  - [ ] Document: Response format spec

- [ ] **ISSUE #M2: No API Documentation**
  - [ ] Add: JSDoc comments to routes
  - [ ] Add: Swagger/OpenAPI annotations
  - [ ] Generate: API documentation
  - [ ] Serve: At `/api-docs` endpoint

- [ ] **ISSUE #M3: No Pagination Limits**
  - [ ] Set: Max limit (100 items)
  - [ ] Set: Default limit (20 items)
  - [ ] Validate: Limit range
  - [ ] Test: Limits enforced

- [ ] **ISSUE #M4: Unused Dependencies**
  - [ ] Audit: Every dependency
  - [ ] Remove: `@reduxjs/toolkit` (unused)
  - [ ] Remove: `react-redux` (unused)
  - [ ] Remove: `socket.io` (unused)
  - [ ] Remove: `swiper` (unused)
  - [ ] Remove: `uuid` (unused)
  - [ ] Remove: `helmet` (unused - will add later)
  - [ ] Keep: `express-rate-limit` (will use)
  - [ ] Document: Why each remaining package needed

- [ ] **ISSUE #M5: No Database Indexing**
  - [ ] Add: Indexes for common queries
  - [ ] Add: Compound indexes for filters
  - [ ] Benchmark: Query performance
  - [ ] Monitor: Slow queries

- [ ] **ISSUE #M6: No Soft Delete**
  - [ ] Add: `isDeleted` boolean field
  - [ ] Add: `deletedAt` timestamp field
  - [ ] Update: All queries to filter deleted
  - [ ] Test: Data never permanently lost

- [ ] **ISSUE #M7: Incomplete Admin Routes**
  - [ ] Fix: All admin endpoints
  - [ ] Implement: Socket.io or complete features
  - [ ] Test: All endpoints work
  - [ ] Remove: Mock returns

- [ ] **ISSUE #M8: No Audit Logging**
  - [ ] Create: Audit log schema
  - [ ] Log: All mutations
  - [ ] Include: User ID, timestamp, changes
  - [ ] Setup: Query interface

---

## LOW SEVERITY ISSUES (5) - NICE TO HAVE

- [ ] **ISSUE #L1: Unused Variables**
  - [ ] Run: Linter with strict rules
  - [ ] Fix: All warnings
  - [ ] Test: No warnings

- [ ] **ISSUE #L2: No TypeScript**
  - [ ] Plan: TypeScript migration (future)
  - [ ] Document: Why it's valuable

- [ ] **ISSUE #L3: Magic Numbers**
  - [ ] Extract: To constants file
  - [ ] Document: What each constant means

- [ ] **ISSUE #L4: Naming Conventions**
  - [ ] Standardize: Boolean field names
  - [ ] Standardize: Function naming
  - [ ] Standardize: Variable naming

- [ ] **ISSUE #L5: Error Boundaries**
  - [ ] Test: Error handling works
  - [ ] Enhance: If needed

---

## ARCHITECTURE IMPROVEMENTS

- [ ] **A1: Add Middleware Chain Pattern**
  - [ ] Document: Middleware order
  - [ ] Implement: Clean pipeline
  - [ ] Test: Order matters

- [ ] **A2: Extract Service Layer**
  - [ ] Create: Services directory
  - [ ] Move: Business logic to services
  - [ ] Keep: Controllers thin

- [ ] **A3: Add Configuration System**
  - [ ] Create: `src/config` directory
  - [ ] Create: Environment config handler
  - [ ] Centralize: All configuration

---

## VERIFICATION & TESTING

- [ ] **Server Startup**
  - [ ] Runs without errors
  - [ ] Logs correct messages
  - [ ] Listens on port 3001

- [ ] **Authentication (Mock Mode)**
  - [ ] Register new user works
  - [ ] Login with credentials works
  - [ ] JWT token generated
  - [ ] Token stored in localStorage

- [ ] **Authentication (Real Mode - if DB available)**
  - [ ] Can switch DEMO_MODE=false
  - [ ] Connects to MongoDB
  - [ ] Auth works with database

- [ ] **All API Endpoints**
  - [ ] GET /api/health returns 200
  - [ ] All routes respond
  - [ ] Error responses formatted correctly

- [ ] **Vite Development**
  - [ ] Frontend runs on 5173
  - [ ] Hot reload works
  - [ ] Proxy works for API calls
  - [ ] No CORS errors

- [ ] **Production Build**
  - [ ] `npm run build` succeeds
  - [ ] `npm run preview` works
  - [ ] No console errors

---

## FINAL CHECKLIST

- [ ] **Code Review**
  - [ ] No lint warnings
  - [ ] No console.logs in production code
  - [ ] Comments where needed
  - [ ] Documentation complete

- [ ] **Testing**
  - [ ] Manual testing complete
  - [ ] No crashes
  - [ ] No errors
  - [ ] Features work

- [ ] **Documentation**
  - [ ] README updated
  - [ ] API docs generated
  - [ ] Setup instructions clear
  - [ ] Known issues documented

- [ ] **Git**
  - [ ] All changes committed
  - [ ] Meaningful commit messages
  - [ ] Clean history
  - [ ] Ready to push

---

## SIGN-OFF

**Phase 2 Implementation:**
- [ ] I have reviewed the complete audit report
- [ ] I understand all 28 issues
- [ ] I approve moving forward with Phase 2A (Critical)
- [ ] I understand the timeline (4-6 hours)
- [ ] I acknowledge no modifications have been made yet

**Approval:**

Approver: ________________________ Date: ___________

---

**READY TO PROCEED WITH PHASE 2?** → YES / NO

If YES, proceed with Phase 2A: Critical Fixes
If NO, request clarifications before proceeding

