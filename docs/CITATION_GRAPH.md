# Citation Graph

The **CitationGraph** is a derived view of citation relationships — a graph of nodes and edges built from citations, references, and evidence links.

## Structure

```typescript
interface CitationGraph {
  nodes: CitationGraphNode[];
  edges: CitationGraphEdge[];
  generatedAt: string;
}

interface CitationGraphNode {
  id: string;
  type: 'citation' | 'source' | 'target' | 'evidence';
  label?: string;
}

interface CitationGraphEdge {
  id: string;
  from: string;
  to: string;
  relationshipType: RelationshipType;
}
```

## Node Types

| Type | Represents |
|------|-----------|
| `citation` | A citation entity |
| `source` | A source knowledge object |
| `target` | A target/claim knowledge object |
| `evidence` | An evidence object linked to a citation |

## Graph Construction

`generateCitationGraph(store)` builds the graph from a `CitationStore`:

1. Each citation creates nodes for itself, its source, and its target
2. Edges connect source → citation → target
3. Evidence links add evidence nodes and edges
4. References add direct source → target edges
5. Duplicate edges (same from/to/type) are deduplicated

## Analysis Functions

- `findCitationsForObject(store, objectId)` — find all citations touching an object
- `findContradictoryPairs(store)` — detect contradictory evidence for the same target

## Future Use

The graph model is designed for consumption by:

- `knowledge-graph` — unified graph visualization
- `search` — traversing citation paths
- `workbench` — interactive exploration
- `encyclopedia` — showing sources for article claims

## Functions

- `generateCitationGraph(store)` — build the graph
