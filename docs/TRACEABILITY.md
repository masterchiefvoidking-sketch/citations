# Traceability

Traceability is the foundational principle of the citations knowledge machine. Every important claim should be able to point to supporting sources, and every citation should preserve the chain of evidence.

## Traceability Fields

Every citation and evidence link carries:

| Field | Purpose |
|-------|---------|
| `sourceObjectId` | Where the evidence comes from |
| `targetObjectId` | What claim or object is being supported |
| `relationshipType` | How source relates to target |
| `evidenceLevel` | Strength tier of the evidence |
| `confidence` | Subjective certainty (0–1) |
| `createdAt` | When the link was established |
| `updatedAt` | When the link was last modified |
| `metadata` | Extensible key-value data |

## Evidence Levels

| Level | Meaning |
|-------|---------|
| `primary` | Original source material |
| `secondary` | Analysis or interpretation of primary sources |
| `tertiary` | Compilation or summary of secondary sources |
| `anecdotal` | Informal or unverified observation |
| `unknown` | Level not yet determined |

## Relationship Types

| Type | Meaning |
|------|---------|
| `supports` | Source provides evidence for the target claim |
| `contradicts` | Source disputes the target claim |
| `extends` | Source builds upon the target |
| `references` | Source mentions the target without judgment |
| `summarizes` | Source condenses the target |
| `derived_from` | Target was produced from the source |
| `related_to` | General association |
| `supersedes` | Source replaces the target |

## EvidenceLink

An `EvidenceLink` connects additional evidence objects to an existing citation:

```typescript
interface EvidenceLink {
  id: string;
  citationId: string;
  evidenceObjectId: string;
  relationshipType: RelationshipType;
  evidenceLevel: EvidenceLevel;
  confidence: number;
  createdAt: string;
  updatedAt: string;
  metadata: Record<string, unknown>;
}
```

## Principles

1. **Preserve, don't judge** — contradictory evidence remains representable
2. **Link, don't copy** — reference objects by ID
3. **Detect breakage** — broken references must be findable
4. **Support multiplicity** — many sources may support one claim

## Functions

- `buildTraceabilityFields(input)` — construct traceability envelope
- `linkEvidence(input)` — attach evidence to a citation
- `linkClaim(citation, input)` — attach a claim to a citation
