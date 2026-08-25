# Community Tool Library — Core Functionality Repair

## MVP identification

The product's core value is enabling neighbors to share physical tools. The minimum viable flow therefore consists of three reliable actions: a resident can list a tool, anyone can view persisted tools, and a user can borrow an available tool or return it later. Ratings, reviews, image uploads, categories, filters, badges, and other enhancements are intentionally outside this repair because they do not improve the essential sharing flow until it is stable.

## Investigation findings

The frontend requested the tool collection from `/api/tools`, but the initial React effect had no dependency array. Every state update caused another request and another render. The update handler also mutated the `tools` array in place and never supplied React with a new state reference, so the interface could remain stale.

The create route built a mock object with `Date.now()` and returned it without calling `prisma.tool.create()`. A newly listed tool therefore disappeared after a refresh. Borrow and return had two separate integration defects: the frontend called `/api/tool/:id` while the backend exposed `/api/tools/:id`, and the frontend discarded the database response while constructing an unchanged local object. The list also used `tool.index` instead of the persisted `tool.id` as its React key.

## Fixes implemented

The backend now validates and trims tool names and descriptions, persists new tools through Prisma, orders tools by newest database id, validates route ids, returns consistent status messages, and returns the updated database row after each borrow or return operation. The client now uses a stable `useCallback`-backed fetch effect, displays load errors with retry behavior, refreshes after successful mutations, calls the correct plural endpoint, uses the returned server state, and keys cards by `tool.id`.

These changes restore the smallest meaningful product behavior without adding feature creep. A user can list a tool, reload the page and still see it, borrow it, see its status change, return it, and recover gracefully from invalid or failed requests.

## Verification

From `client/`, run `npm install` followed by `npm run build`. From `server/`, run `npm install` followed by `node --check index.js`, `node --check routes/tools.js`, and configure `DATABASE_URL` before running the API against PostgreSQL. The Prisma schema already models the required `Tool` fields.

## Submission links

- Public Pull Request: https://github.com/Haritrivenialeti20/community-tool-library-mvp/pull/1
- Video Explanation: https://drive.google.com/file/d/1ZqboVQWa6oqncxcRaQeT-AKdKVgW5GVo/view?usp=sharing
