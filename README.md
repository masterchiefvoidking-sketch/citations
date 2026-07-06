# citations

The canonical citation machine for the personal digital ecosystem.

**citations** manages references between claims, evidence, sources, documents, and knowledge objects. It preserves traceability — the ability to follow a claim back to its supporting sources — without performing research, writing articles, archiving documents, searching, or judging truth.

## What citations is

- A **traceability layer** that links claims to sources and evidence
- A **reference graph** builder for citation relationships
- A **validation and health** system for detecting broken references
- A **style model** that names citation formats (APA, MLA, etc.) for future adapters
- A **local-first TypeScript library** with no UI and no server

## What citations is not

| System | Role | citations difference |
|--------|------|---------------------|
| **research** | Investigates questions and gathers findings | citations does not perform research; it records links after research exists |
| **encyclopedia** | Writes and organizes knowledge articles | citations does not write content; it points to it |
| **library** | Catalogs and manages document collections | citations does not store documents; it references them |
| **archives** | Preserves and retrieves stored artifacts | citations does not archive; it traces relationships |
| **glossary** | Defines terms and concepts | citations links objects; it does not define them |
| **search** | Finds content across corpora | citations does not search; it validates existing links |

citations is also **not** a bibliography manager, research notebook, documentation system, or AI reasoning engine.

## Relationship to other repositories

**Consumes:**

- `identity` — object IDs and types
- `contracts` — shared schemas
- `knowledge` — knowledge objects being cited
- `research` — findings that produce citations
- `library` — source documents
- `archives` — preserved artifacts
- `glossary` — defined terms

**Produces:**

- `Citation`, `CitationCollection`, `Reference`, `SourceReference`
- `EvidenceLink`, `CitationGraph`, `CitationReport`

**Future integrations:** encyclopedia, documentation, publishing, curriculum, knowledge-graph, search, workbench

## Installation

```bash
npm install
```

## Example usage

```typescript
import {
  createCitation,
  createReference,
  linkEvidence,
  generateCitationGraph,
  validateCitation,
  calculateCitationHealth,
  generateCitationReport,
  findBrokenReferences,
} from 'citations';

// Create a citation linking a source to a claim
const citation = createCitation({
  sourceObjectId: 'library:paper-42',
  targetObjectId: 'knowledge:claim-7',
  relationshipType: 'supports',
  evidenceLevel: 'primary',
  confidence: 0.85,
  status: 'verified',
});

// Create a reference between knowledge objects
const reference = createReference({
  sourceId: 'library:paper-42',
  targetId: 'knowledge:claim-7',
  relationshipType: 'supports',
});

// Link additional evidence to the citation
const evidence = linkEvidence({
  citationId: citation.id,
  evidenceObjectId: 'archives:dataset-3',
  relationshipType: 'supports',
  evidenceLevel: 'secondary',
});

// Validate against a knowledge registry
const registry = { has: (id: string) => id.startsWith('library:') || id.startsWith('knowledge:') };
const validation = validateCitation(citation, registry);

// Build a citation graph
const store = {
  citations: [citation],
  references: [reference],
  evidenceLinks: [evidence],
  sourceReferences: [],
  collections: [],
  registry,
};

const graph = generateCitationGraph(store);
const health = calculateCitationHealth(store);
const report = generateCitationReport(store);
const broken = findBrokenReferences(store.references, registry);
```

## Citation statuses

| Status | Meaning |
|--------|---------|
| `draft` | Created but not yet verified |
| `verified` | Confirmed and in active use |
| `superseded` | Replaced by a newer citation |
| `deprecated` | No longer recommended |
| `archived` | Retained for history only |

## Relationship types

`supports` · `contradicts` · `extends` · `references` · `summarizes` · `derived_from` · `related_to` · `supersedes`

## Development

```bash
npm install
npm test
npm run build
npm run typecheck
npm run lint
```

## Documentation

- [Citation Model](docs/CITATION_MODEL.md)
- [Reference Model](docs/REFERENCE_MODEL.md)
- [Source Model](docs/SOURCE_MODEL.md)
- [Traceability](docs/TRACEABILITY.md)
- [Citation Graph](docs/CITATION_GRAPH.md)
- [Style Model](docs/STYLE_MODEL.md)
- [Non-Goals](docs/NON_GOALS.md)
- [Decisions](docs/DECISIONS.md)

## Current limitations

- No persistence layer — operates on in-memory data structures
- No citation formatting — styles are modeled, not rendered
- No network or async I/O — purely local functions
- No integration adapters — consumes/produces types only
- Registry validation is optional and caller-provided
- No deduplication of citations across collections

## License

MIT
