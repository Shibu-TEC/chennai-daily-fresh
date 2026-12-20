# Design Document: JS to TypeScript Conversion

## Overview

This design covers the migration of the Thavaram-APP full-stack project from JavaScript/JSX to TypeScript/TSX. The conversion is purely mechanical — file renames plus minimal type annotations — with zero behavioral changes. The strategy is "gradual/loose typing": use `any` liberally where full typing would require deep refactoring, and tighten types incrementally in the future.

The project has two distinct module systems:
- **Frontend** (ESM, `type: "module"`): React + Vite, ~65 JSX files
- **Backend** (CommonJS): Express + Node.js + PostgreSQL, ~27 JS files

Vite already supports TypeScript natively, so the frontend needs only a `tsconfig.json` and renamed files. The backend needs `ts-node` (or `tsx`) for development and a compile step for production.

## Architecture

The migration does not alter the application architecture. It adds a TypeScript compilation layer on top of the existing structure:

```mermaid
graph TD
    subgraph Frontend
        A[tsconfig.json] --> B[Vite Build]
        B --> C[Bundled JS Output]
        D[*.tsx / *.ts files] --> B
    end

    subgraph Backend
        E[server/tsconfig.json] --> F[ts-node dev]
        E --> G[tsc build]
        H[*.ts files] --> F
        H --> G
        G --> I[server/dist/*.js]
    end
```

**Key architectural decisions:**

1. **No monorepo tsconfig** — Frontend and backend have separate `tsconfig.json` files because they use different module systems (ESM vs CommonJS) and different targets.

2. **Vite handles frontend compilation** — `tsconfig.json` at root sets `noEmit: true`. Vite uses esbuild for fast TS transpilation; tsc is only for type-checking.

3. **Backend uses ts-node for dev, tsc for prod** — Development uses `ts-node` with `--transpile-only` for speed. Production compiles to JavaScript in `server/dist/`.

4. **allowJs: true during migration** — Both tsconfigs allow `.js` files so conversion can happen incrementally without breaking the build mid-migration.

## Components and Interfaces

### Frontend TypeScript Configuration

```json
// tsconfig.json (project root)
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    "strict": false,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true,
    "allowJs": true
  },
  "include": ["src"]
}
```

### Backend TypeScript Configuration

```json
// server/tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "allowJs": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### Frontend Dependencies to Add

```json
{
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0"
  }
}
```

### Backend Dependencies to Add

```json
{
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/node": "^20.0.0",
    "@types/express": "^4.17.0",
    "@types/cors": "^2.8.0",
    "@types/cookie-parser": "^1.4.0",
    "@types/bcryptjs": "^2.4.0",
    "@types/jsonwebtoken": "^9.0.0",
    "@types/multer": "^1.4.0",
    "@types/nodemailer": "^6.4.0",
    "@types/pg": "^8.11.0",
    "ts-node": "^10.9.0"
  }
}
```

### Typing Patterns

**React Component (Loose):**
```tsx
// Loose typing - use when props are complex or passed through many layers
const AdminProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  // ... component logic unchanged
};
export default AdminProducts;
```

**React Context (Typed):**
```tsx
interface AuthContextType {
  user: any;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);
```

**Express Route Handler:**
```ts
import { Request, Response, NextFunction } from 'express';
import { Router } from 'express';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM products');
    res.json(result.rows);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
```

**API Service:**
```ts
import axios, { AxiosInstance } from 'axios';

const api: AxiosInstance = axios.create({
  baseURL: '/api',
});

export default api;
```

## Data Models

No data model changes are required. This conversion adds TypeScript type annotations on top of existing runtime data structures without modifying them.

For the gradual typing strategy, complex data shapes (products, orders, users) will use `any` or minimal interfaces:

```ts
// Minimal interface for the most commonly used shapes
interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  [key: string]: any; // Allow additional fields without blocking
}

// For complex nested objects, use any
type Product = any;
type Order = any;
```

These can be refined incrementally after the initial conversion is complete.

## Error Handling

No changes to error handling logic. The conversion only adds type annotations to existing try/catch blocks:

- Express error handlers: Annotate `err` parameter as `any` or `Error`
- React error boundaries: No changes needed
- Axios interceptors: Add `AxiosError` type where caught

Pattern for existing catch blocks:
```ts
} catch (err: any) {
  // existing error handling logic unchanged
  res.status(500).json({ error: err.message || 'Server error' });
}
```

## Testing Strategy

**Why Property-Based Testing does NOT apply here:**

This feature is a file migration — renaming files and adding type annotations. There are no pure functions, algorithms, parsers, or data transformations being created. The "correctness" of this migration is verified by:

1. **Build verification** — `vite build` succeeds for frontend, `tsc --noEmit` succeeds for backend
2. **Runtime verification** — The application starts and serves requests identically to before
3. **No logic changes** — Since no behavior is modified, there's nothing to property-test

**Verification approach:**

| Check | Frontend | Backend |
|-------|----------|---------|
| Type checking | `npx tsc --noEmit` | `npx tsc --noEmit` (in server/) |
| Build | `npm run build` (Vite) | `npx tsc` (compiles to dist/) |
| Runtime | Dev server starts | `ts-node src/index.ts` starts |

**Incremental verification:**
- After each batch of conversions, run the appropriate build command
- Fix any type errors by adding `any` annotations or `: any` casts
- Verify the dev server still starts and responds correctly

**Smoke tests (manual):**
- Frontend loads in browser
- Login flow works
- Admin panel accessible
- Store pages render products
- API endpoints return expected data
