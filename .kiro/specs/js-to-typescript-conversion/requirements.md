# Requirements Document

## Introduction

Convert all JavaScript/JSX files in the Thavaram-APP full-stack project to TypeScript/TSX. The frontend uses React + Vite + Tailwind CSS (ESM), and the backend uses Express + Node.js + PostgreSQL (CommonJS). The conversion follows a gradual/loose typing strategy — using `any` where complex typing would slow down progress — with zero behavioral changes to existing functionality.

## Glossary

- **Frontend**: The React + Vite client application located in `src/` with ESM module system (`type: "module"`)
- **Backend**: The Express + Node.js server located in `server/src/` with CommonJS module system (`type: "commonjs"`)
- **Loose_Typing**: A TypeScript typing strategy that uses `any` for complex or deeply-nested types to avoid blocking conversion progress
- **Build_System**: The compilation and bundling toolchain — Vite for frontend, ts-node/tsx for backend development
- **TSConfig**: TypeScript configuration file (`tsconfig.json`) that defines compiler options and file inclusion rules
- **JSX_File**: A JavaScript file containing React component markup (`.jsx` extension)
- **TSX_File**: A TypeScript file containing React component markup (`.tsx` extension)
- **Route_File**: A backend Express route handler file in `server/src/routes/`

## Requirements

### Requirement 1: Frontend TypeScript Infrastructure

**User Story:** As a developer, I want TypeScript configured for the frontend Vite project, so that I can write type-safe React components with full IDE support.

#### Acceptance Criteria

1. THE Build_System SHALL include `typescript` and `@types/react` and `@types/react-dom` as devDependencies in the root `package.json`
2. THE Frontend SHALL have a `tsconfig.json` at the project root with strict mode disabled and `jsx` set to `react-jsx`
3. WHEN Vite builds the Frontend, THE Build_System SHALL compile all `.tsx` and `.ts` files without errors
4. THE TSConfig SHALL set `noEmit: true` since Vite handles bundling directly
5. THE TSConfig SHALL allow JavaScript files during migration via `allowJs: true`

### Requirement 2: Backend TypeScript Infrastructure

**User Story:** As a developer, I want TypeScript configured for the backend Express server, so that I can develop with type checking while maintaining CommonJS compatibility.

#### Acceptance Criteria

1. THE Build_System SHALL include `typescript`, `@types/node`, `@types/express`, `ts-node`, and relevant `@types/*` packages as devDependencies in `server/package.json`
2. THE Backend SHALL have a `server/tsconfig.json` with `module: "commonjs"` and `esModuleInterop: true`
3. THE Backend TSConfig SHALL target `ES2020` or newer for Node.js compatibility
4. WHEN the development script runs, THE Build_System SHALL execute TypeScript files directly using `ts-node` or `tsx`
5. THE Backend TSConfig SHALL set `outDir` to a `dist/` directory for compiled JavaScript output
6. THE Backend TSConfig SHALL allow JavaScript files during migration via `allowJs: true`

### Requirement 3: Frontend Core File Conversion

**User Story:** As a developer, I want the core frontend files (entry points, contexts, services) converted to TypeScript, so that the most shared and imported modules have type information.

#### Acceptance Criteria

1. WHEN converting frontend files, THE Frontend SHALL rename `src/main.jsx` to `src/main.tsx` and `src/App.jsx` to `src/App.tsx` with appropriate type annotations
2. WHEN converting context files, THE Frontend SHALL rename `src/context/AuthContext.jsx` to `src/context/AuthContext.tsx` and `src/context/CartContext.jsx` to `src/context/CartContext.tsx` with typed context values
3. WHEN converting the API service, THE Frontend SHALL rename `src/services/api.js` to `src/services/api.ts` with typed request/response functions
4. WHEN converting layout components, THE Frontend SHALL rename all files in `src/components/layout/` from `.jsx` to `.tsx` with component prop types
5. THE Frontend SHALL update the `index.html` entry point reference from `main.jsx` to `main.tsx`

### Requirement 4: Frontend Page Conversion

**User Story:** As a developer, I want all frontend page components converted to TypeScript, so that the entire React application benefits from type checking.

#### Acceptance Criteria

1. WHEN converting admin pages, THE Frontend SHALL rename all files in `src/pages/admin/` from `.jsx` to `.tsx` using Loose_Typing for complex state and props
2. WHEN converting store pages, THE Frontend SHALL rename all files in `src/pages/store/` from `.jsx` to `.tsx` using Loose_Typing for complex state and props
3. WHEN converting remaining pages, THE Frontend SHALL rename files in `src/pages/auth/`, `src/pages/customers/`, `src/pages/dashboard/`, `src/pages/orders/`, `src/pages/pos/`, and `src/pages/products/` from `.jsx` to `.tsx`
4. WHEN converting `src/components/RichEditor.jsx`, THE Frontend SHALL rename it to `src/components/RichEditor.tsx` with appropriate component typing
5. WHEN the `vite.config.js` is converted, THE Frontend SHALL rename it to `vite.config.ts` with typed configuration

### Requirement 5: Backend Core File Conversion

**User Story:** As a developer, I want the backend core files (entry point, database, middleware) converted to TypeScript, so that the server's foundational modules have type safety.

#### Acceptance Criteria

1. WHEN converting the server entry point, THE Backend SHALL rename `server/src/index.js` to `server/src/index.ts` with typed Express application setup
2. WHEN converting the database module, THE Backend SHALL rename `server/src/db/index.js` to `server/src/db/index.ts` with typed Pool configuration and query helpers
3. WHEN converting middleware files, THE Backend SHALL rename `server/src/middleware/auth.js` to `server/src/middleware/auth.ts` and `server/src/middleware/images.js` to `server/src/middleware/images.ts` with typed request/response/next parameters
4. WHEN converting the sync module, THE Backend SHALL rename `server/src/sync/neonSync.js` to `server/src/sync/neonSync.ts` with appropriate type annotations

### Requirement 6: Backend Route Conversion

**User Story:** As a developer, I want all backend route handlers converted to TypeScript, so that API request handling benefits from type checking.

#### Acceptance Criteria

1. WHEN converting route files, THE Backend SHALL rename all 22 files in `server/src/routes/` from `.js` to `.ts` with typed Express `Request`, `Response`, and `NextFunction` parameters
2. WHEN a route handler uses database queries, THE Backend SHALL type query results using `any` or a generic row type to avoid blocking conversion
3. WHEN a route handler receives request body data, THE Backend SHALL annotate the body type using inline types or `any` for complex payloads

### Requirement 7: Build Verification

**User Story:** As a developer, I want the build to pass after conversion, so that I can be confident the migration did not break existing functionality.

#### Acceptance Criteria

1. WHEN `npm run build` is executed in the project root, THE Build_System SHALL produce a successful Vite production build with zero TypeScript errors
2. WHEN `npx tsc --noEmit` is executed in the server directory, THE Build_System SHALL complete type checking with zero errors
3. WHEN the Backend starts, THE Build_System SHALL execute the TypeScript entry point without runtime errors
4. IF a TypeScript compilation error occurs during conversion, THEN THE Build_System SHALL allow resolution using Loose_Typing (`any`) rather than blocking progress

### Requirement 8: Zero Behavioral Changes

**User Story:** As a developer, I want the application to behave identically after conversion, so that users experience no regressions.

#### Acceptance Criteria

1. THE Frontend SHALL maintain identical runtime behavior after conversion — no logic changes, only type annotations and file renames
2. THE Backend SHALL maintain identical API behavior after conversion — all endpoints return the same responses for the same inputs
3. WHEN import paths reference converted files, THE Build_System SHALL resolve them correctly without runtime errors
4. THE Frontend SHALL preserve all existing React component props, state, and effects without modification
