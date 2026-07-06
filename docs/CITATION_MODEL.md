# Citation Model

A **Citation** is the core entity in the citations knowledge machine. It represents a traceable link between a source object and a target object (typically a claim).

## Structure

```typescript
interface Citation {
  id: string;
  status: CitationStatus;
  sourceObjectId: string;
  targetObjectId: string;
  relationshipType: RelationshipType;
  evidenceLevel: EvidenceLevel;
  confidence: number;
  label?: string;
  styleHint?: CitationStyle;
  createdAt: string;
  updatedAt: string;
  metadata: Record<string, unknown>;
}
```

## Lifecycle

Citations move through five statuses:

1. **draft** — newly created, not yet reviewed
2. **verified** — confirmed as accurate and active
3. **superseded** — replaced by a newer citation for the same relationship
4. **deprecated** — explicitly marked as no longer recommended
5. **archived** — retained for historical traceability only

## Rules

- Citations reference existing knowledge objects by ID — they do not duplicate source material
- Source and target must be different objects
- Multiple citations may support the same claim
- Contradictory evidence must remain representable via `contradicts` relationship type
- Confidence is a number from 0 to 1

## CitationCollection

A `CitationCollection` groups related citations under a name. Collections are organizational — they do not change citation semantics.

## Functions

- `createCitation(input)` — create a new citation
- `updateCitationStatus(citation, status)` — transition lifecycle status
- `createCitationCollection(name, citationIds)` — group citations
- `addCitationToCollection(collection, citationId)` — add to a collection
