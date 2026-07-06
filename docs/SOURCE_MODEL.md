# Source Model

A **SourceReference** is a pointer to a source object without duplicating its content. Sources live in other kingdoms (library, archives, research) — citations only holds the reference.

## Structure

```typescript
interface SourceReference {
  id: string;
  sourceObjectId: string;
  sourceType: string;
  locator?: string;
  title?: string;
  createdAt: string;
  updatedAt: string;
  metadata: Record<string, unknown>;
}
```

## Fields

| Field | Purpose |
|-------|---------|
| `sourceObjectId` | ID in the originating kingdom (e.g. `library:paper-42`) |
| `sourceType` | Type from contracts/identity (e.g. `library.document`) |
| `locator` | Optional sub-location (page, section, timestamp) |
| `title` | Optional human-readable label (not the full document) |

## Rules

- **Do not duplicate source material** — store only IDs and locators
- Source type comes from the `contracts` and `identity` kingdoms
- A single source may be referenced by many citations
- Locators are opaque strings — interpretation belongs to the source kingdom

## Functions

- `createSourceReference(input)` — create a source pointer
