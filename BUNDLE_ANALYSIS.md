# Bundle Size Analysis

## How to See Bundle Sizes

### Quick View (What we used)

```bash
pnpm build
```

This shows a table with all route sizes:

- `/rsc/recipe/[id]` → **1.06 kB** (page code) + **116 kB** (total with runtime)
- `/traditional/recipe/[id]` → **44.1 kB** (page code) + **159 kB** (total with runtime)

### Detailed Visual Analysis

```bash
pnpm build:analyze
```

This will:

1. Build your app
2. Open an interactive treemap in your browser
3. Show exactly what's in each bundle

### What the Numbers Mean

**Route Size**: Only the page-specific JavaScript

- RSC: 1.06 kB (just SaveButton + CommentForm)
- Traditional: 44.1 kB (includes date-fns, marked, lodash)

**First Load JS**: Total JS downloaded when visiting the page

- RSC: 116 kB
- Traditional: 159 kB

**The Difference**:

- Page code is **41.6x smaller** with RSC
- Total bundle is **37% smaller** with RSC

### Evidence in Browser

1. Open DevTools → Network tab
2. Filter by "JS"
3. Visit `/rsc/recipe/1`
4. Note the total JS downloaded
5. Visit `/traditional/recipe/1`
6. Compare!

You'll see the traditional version loads significantly more JavaScript.

## Why This Matters

On a slow 3G connection:

- 43 kB difference = ~3 seconds of download time
- Plus parsing/execution time for the extra JS
- Plus the waterfall effect of sequential requests

RSC eliminates all of this by running heavy libraries on the server.
