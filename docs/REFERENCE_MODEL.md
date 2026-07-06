# Reference Model

A **Reference** is a directed link between two knowledge objects. References are simpler than citations — they track connectivity without the full traceability envelope.

## Structure

```typescript
interface Reference {
  id: string;
  sourceId: string;
  targetId: string;
  relationshipType: RelationshipType;
  status: ReferenceStatus;
  createdAt: string;
  updatedAt: string;
  metadata: Record<string, unknown>;
}
```

## Reference Status

| Status | Meaning |
|--------|---------|
| `active` | Both endpoints resolve in the knowledge registry |
| `broken` | One or both endpoints cannot be resolved |
| `resolved` | Previously broken, now repaired |

## Relationship to Citations

- A **Citation** is a rich, traceable claim-to-source link with evidence level and confidence
- A **Reference** is a lightweight directed edge in the knowledge graph
- Citations generate graph edges; references provide additional connectivity

## Broken Reference Detection

References are considered broken when:

1. Their status is explicitly `broken`
2. The source ID is not in the knowledge registry
3. The target ID is not in the knowledge registry

Use `findBrokenReferences(references, registry)` to detect them.

## Functions

- `createReference(input)` — create a new reference
- `markReferenceBroken(reference)` — mark as broken
- `markReferenceResolved(reference)` — mark as repaired
- `findBrokenReferences(references, registry)` — detect broken links
