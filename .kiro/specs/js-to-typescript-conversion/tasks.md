# Implementation Plan: JS to TypeScript Conversion

## Overview

Gradual migration of all JavaScript/JSX files to TypeScript/TSX across the full-stack Thavaram-APP. The approach is infrastructure-first, then core shared files, then pages/routes in logical batches with build verification after each major step.

## Tasks

- [x] 1. Set up frontend TypeScript infrastructure
  - Install `typescript`, `@types/react`, `@types/react-dom` as devDependencies in root `package.json`
  - Create `tsconfig.json` at project root with `strict: false`, `allowJs: true`, `jsx: react-jsx`, `noEmit: true`, `moduleResolution: bundler`
  - Rename `vite.config.js` to `vite.config.ts` and add proper type imports
  - Update `index.html` script src from `src/main.jsx` to `src/main.tsx`
  - Verify `npm run build` still passes
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 4.5_

- [x] 2. Set up backend TypeScript infrastructure
  - Install `typescript`, `ts-node`, `@types/node`, `@types/express`, `@types/cors`, `@types/cookie-parser`, `@types/bcryptjs`, `@types/jsonwebtoken`, `@types/multer`, `@types/nodemailer`, `@types/pg` as devDependencies in `server/package.json`
  - Create `server/tsconfig.json` with `module: commonjs`, `target: ES2020`, `esModuleInterop: true`, `strict: false`, `allowJs: true`, `outDir: ./dist`
  - Update `server/package.json` scripts: `"dev": "ts-node src/index.ts"` and `"build": "tsc"`
  - Add `server/dist/` to `server/.gitignore`
  - Verify `npx tsc --noEmit` passes in server directory (with allowJs, existing JS should pass)
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_

- [x] 3. Convert frontend core files
  - [x] 3.1 Convert entry points and API service
    - Rename `src/main.jsx` → `src/main.tsx`, add type annotations for ReactDOM.createRoot
    - Rename `src/App.jsx` → `src/App.tsx`, type the component as `React.FC` or plain function return
    - Rename `src/services/api.js` → `src/services/api.ts`, type the axios instance and interceptors
    - _Requirements: 3.1, 3.3_

  - [x] 3.2 Convert context providers
    - Rename `src/context/AuthContext.jsx` → `src/context/AuthContext.tsx`, define `AuthContextType` interface with typed methods, use `createContext<AuthContextType | null>(null)`
    - Rename `src/context/CartContext.jsx` → `src/context/CartContext.tsx`, define `CartContextType` interface, type cart items as `any[]`
    - _Requirements: 3.2_

  - [x] 3.3 Convert layout components
    - Rename all 6 files in `src/components/layout/` from `.jsx` to `.tsx`: Header, Layout, StoreBottomNav, StoreFooter, StoreHeader, StoreLayout
    - Add `React.FC` or inline prop types where props are used
    - Rename `src/components/RichEditor.jsx` → `src/components/RichEditor.tsx`
    - _Requirements: 3.4, 4.4_

  - [x] 3.4 Verify frontend core conversion
    - Run `npm run build` to verify Vite compiles all converted files
    - Fix any import path issues or type errors with `any`
    - _Requirements: 7.1_

- [x] 4. Convert frontend store pages
  - Rename all 11 files in `src/pages/store/` from `.jsx` to `.tsx`: Account, Cart, CategoryList, CategoryPage, Chat, CollectionPage, Home, MyOrders, OrderDetail, ProductDetail, SearchPage
  - Add `any` types for complex state (products, orders, cart items)
  - Type event handlers as `React.ChangeEvent<HTMLInputElement>` etc. where needed, or use `any`
  - Run `npm run build` to verify
  - _Requirements: 4.2, 7.1, 8.1_

- [x] 5. Convert frontend admin pages (batch 1: A-D)
  - Rename files in `src/pages/admin/` from `.jsx` to `.tsx`: AdminAnalytics, AdminBackup, AdminBanners, AdminBilling, AdminCategories, AdminChatSettings, AdminCollections, AdminCommunity, AdminDashboard, AdminDelivery, AdminDeliverySettings
  - Use Loose_Typing for all state variables and API responses
  - Run `npm run build` to verify
  - _Requirements: 4.1, 7.1, 8.1_

- [x] 6. Convert frontend admin pages (batch 2: E-P)
  - Rename files in `src/pages/admin/` from `.jsx` to `.tsx`: AdminEmailConfig, AdminFeaturedCollection, AdminImport, AdminLayout, AdminLegal, AdminOfferStrips, AdminOrders, AdminOrdersDashboard, AdminPackageDeals, AdminPackagePurchases, AdminPaymentSettings, AdminPOS, AdminProducts, AdminPromoCodes
  - Use Loose_Typing for all state variables and API responses
  - Run `npm run build` to verify
  - _Requirements: 4.1, 7.1, 8.1_

- [x] 7. Convert frontend admin pages (batch 3: R-W) and remaining pages
  - Rename remaining `src/pages/admin/` files from `.jsx` to `.tsx`: AdminReports, AdminSecurity, AdminSendEmail, AdminSEO, AdminSiteSettings, AdminSKUs, AdminSourcingRequests, AdminStock, AdminSubscriptionDashboard, AdminSubscriptionPlans, AdminSupportChats, AdminTestimonials, AdminUserAnalytics, AdminUsers, AdminWhatsApp
  - Rename `src/pages/auth/Login.jsx` → `src/pages/auth/Login.tsx`
  - Rename `src/pages/customers/Customers.jsx` → `src/pages/customers/Customers.tsx`
  - Rename `src/pages/dashboard/Dashboard.jsx` → `src/pages/dashboard/Dashboard.tsx`
  - Rename `src/pages/orders/Orders.jsx` → `src/pages/orders/Orders.tsx`
  - Rename `src/pages/pos/POS.jsx` → `src/pages/pos/POS.tsx`
  - Rename `src/pages/products/Products.jsx` → `src/pages/products/Products.tsx`
  - Run `npm run build` to verify
  - _Requirements: 4.1, 4.3, 7.1, 8.1_

- [x] 8. Checkpoint - Frontend fully converted
  - Run `npm run build` — must pass with zero errors
  - Run `npx tsc --noEmit` from root — must pass
  - Verify no `.jsx` or `.js` files remain in `src/` (except config files)
  - Ensure all tests pass, ask the user if questions arise.
  - _Requirements: 7.1, 8.1, 8.3, 8.4_

- [x] 9. Convert backend core files
  - [x] 9.1 Convert entry point and database module
    - Rename `server/src/index.js` → `server/src/index.ts`, type the Express app, add `import express from 'express'` with proper types
    - Rename `server/src/db/index.js` → `server/src/db/index.ts`, type the `Pool` instance and export typed query helper
    - _Requirements: 5.1, 5.2_

  - [x] 9.2 Convert middleware files
    - Rename `server/src/middleware/auth.js` → `server/src/middleware/auth.ts`, type parameters as `(req: Request, res: Response, next: NextFunction)`
    - Rename `server/src/middleware/images.js` → `server/src/middleware/images.ts`, type multer configuration
    - _Requirements: 5.3_

  - [x] 9.3 Convert sync module
    - Rename `server/src/sync/neonSync.js` → `server/src/sync/neonSync.ts`, add appropriate type annotations
    - _Requirements: 5.4_

  - [x] 9.4 Verify backend core conversion
    - Run `npx tsc --noEmit` in `server/` directory
    - Fix any type errors with `any` annotations
    - _Requirements: 7.2_

- [x] 10. Convert backend routes (batch 1: A-D)
  - Rename `server/src/routes/` files from `.js` to `.ts`: accounts, accounts_extra, auth, backup, banners, categories, collections, community, communityToken, delivery
  - Add typed `Request`, `Response`, `NextFunction` to all handler parameters
  - Type query results as `any` or use generic `QueryResult`
  - Run `npx tsc --noEmit` in `server/` to verify
  - _Requirements: 6.1, 6.2, 6.3, 7.2_

- [x] 11. Convert backend routes (batch 2: I-W)
  - Rename remaining `server/src/routes/` files from `.js` to `.ts`: import, notifications, orders, orders_extra, packages, posAndBilling, products, push, security, settings, skus, whatsapp
  - Add typed `Request`, `Response`, `NextFunction` to all handler parameters
  - Type query results as `any` or use generic `QueryResult`
  - Run `npx tsc --noEmit` in `server/` to verify
  - _Requirements: 6.1, 6.2, 6.3, 7.2_

- [x] 12. Checkpoint - Backend fully converted
  - Run `npx tsc --noEmit` in `server/` — must pass with zero errors
  - Run `npx tsc` in `server/` to verify compilation to `dist/` works
  - Verify `ts-node src/index.ts` starts the server without errors
  - Verify no `.js` files remain in `server/src/` 
  - Ensure all tests pass, ask the user if questions arise.
  - _Requirements: 7.2, 7.3, 8.2, 8.3_

- [x] 13. Final verification and cleanup
  - Run `npm run build` from project root — frontend build must succeed
  - Run `npx tsc` in `server/` — backend compilation must succeed
  - Remove `allowJs: true` from both tsconfig files (all JS files should be converted)
  - Verify both builds still pass after removing `allowJs`
  - Update `server/package.json` start script to use compiled output: `"start": "node dist/index.js"`
  - Clean up any remaining `postcss.config.js` or other root config files that should be `.ts`
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 8.1, 8.2_

## Notes

- No tasks are marked optional (`*`) because there are no property-based or unit tests for this migration — correctness is verified by build success
- Each batch includes a build verification step to catch errors early
- Use `any` freely during conversion — type refinement is a separate future effort
- The `postcss.config.js` and `tailwind.config.js` (if present) can remain as `.js` since they are tool configs, not application code
- Import paths in React components typically don't include extensions, so file renames should not require import path updates
- Backend CommonJS `require()` calls need to be updated to reference `.ts` files or use extensionless paths
