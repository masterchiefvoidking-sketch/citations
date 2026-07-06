# Style Model

The style model names citation formatting conventions without implementing rendering. Future adapters in publishing, documentation, and encyclopedia kingdoms will consume these identifiers to produce formatted output.

## Supported Styles

| ID | Name |
|----|------|
| `apa` | American Psychological Association |
| `mla` | Modern Language Association |
| `chicago` | Chicago Manual of Style |
| `ieee` | Institute of Electrical and Electronics Engineers |
| `custom` | Custom Ecosystem Style |

## Usage

Citations may carry an optional `styleHint` field:

```typescript
const citation = createCitation({
  sourceObjectId: 'library:paper-1',
  targetObjectId: 'knowledge:claim-1',
  relationshipType: 'supports',
  styleHint: 'apa',
});
```

## Adapter Contract (Future)

Each style adapter should:

1. Accept a `Citation` or `CitationCollection`
2. Resolve source metadata from `library` or `archives`
3. Produce formatted citation strings per style rules
4. Not modify the citation data

## Functions

- `isValidCitationStyle(value)` — check style identifier
- `describeCitationStyle(style)` — get style metadata for adapters

## Intentionally Excluded

- No string formatting or template rendering
- No bibliography file generation (BibTeX, RIS, etc.)
- No locale or language handling
- No footnote vs. endnote logic

These belong in `publishing` or `documentation` adapters.
