import { randomUUID } from 'node:crypto';
import type {
  Citation,
  CitationGraph,
  CitationGraphEdge,
  CitationGraphNode,
  CitationStore,
  EvidenceLink,
} from './types.js';

function ensureNode(
  nodeMap: Map<string, CitationGraphNode>,
  id: string,
  type: CitationGraphNode['type'],
  label?: string,
): void {
  if (!nodeMap.has(id)) {
    nodeMap.set(id, { id, type, label });
  }
}

/** Build a citation graph from store contents. */
export function generateCitationGraph(store: CitationStore): CitationGraph {
  const nodeMap = new Map<string, CitationGraphNode>();
  const edges: CitationGraphEdge[] = [];

  for (const citation of store.citations) {
    ensureNode(nodeMap, citation.id, 'citation', citation.label);
    ensureNode(nodeMap, citation.sourceObjectId, 'source');
    ensureNode(nodeMap, citation.targetObjectId, 'target');

    edges.push({
      id: randomUUID(),
      from: citation.sourceObjectId,
      to: citation.id,
      relationshipType: 'references',
    });
    edges.push({
      id: randomUUID(),
      from: citation.id,
      to: citation.targetObjectId,
      relationshipType: citation.relationshipType,
    });
  }

  for (const link of store.evidenceLinks) {
    addEvidenceToGraph(link, nodeMap, edges);
  }

  for (const ref of store.references) {
    ensureNode(nodeMap, ref.sourceId, 'source');
    ensureNode(nodeMap, ref.targetId, 'target');
    edges.push({
      id: ref.id,
      from: ref.sourceId,
      to: ref.targetId,
      relationshipType: ref.relationshipType,
    });
  }

  return {
    nodes: Array.from(nodeMap.values()),
    edges: deduplicateEdges(edges),
    generatedAt: new Date().toISOString(),
  };
}

function addEvidenceToGraph(
  link: EvidenceLink,
  nodeMap: Map<string, CitationGraphNode>,
  edges: CitationGraphEdge[],
): void {
  ensureNode(nodeMap, link.citationId, 'citation');
  ensureNode(nodeMap, link.evidenceObjectId, 'evidence');
  edges.push({
    id: link.id,
    from: link.citationId,
    to: link.evidenceObjectId,
    relationshipType: link.relationshipType,
  });
}

function deduplicateEdges(edges: CitationGraphEdge[]): CitationGraphEdge[] {
  const seen = new Set<string>();
  return edges.filter((edge) => {
    const key = `${edge.from}|${edge.to}|${edge.relationshipType}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Find all citations that directly or indirectly relate to a given object ID. */
export function findCitationsForObject(
  store: CitationStore,
  objectId: string,
): Citation[] {
  return store.citations.filter(
    (c) =>
      c.sourceObjectId === objectId ||
      c.targetObjectId === objectId ||
      store.evidenceLinks.some(
        (l) =>
          l.citationId === c.id && l.evidenceObjectId === objectId,
      ),
  );
}

/** Detect contradictory evidence pairs for the same target. */
export function findContradictoryPairs(
  store: CitationStore,
): Array<{ citationA: Citation; citationB: Citation }> {
  const pairs: Array<{ citationA: Citation; citationB: Citation }> = [];

  for (let i = 0; i < store.citations.length; i++) {
    for (let j = i + 1; j < store.citations.length; j++) {
      const a = store.citations[i]!;
      const b = store.citations[j]!;

      if (a.targetObjectId !== b.targetObjectId) continue;

      const aContradicts =
        a.relationshipType === 'contradicts' ||
        b.relationshipType === 'contradicts';
      const explicitContradiction =
        a.relationshipType === 'contradicts' &&
        b.relationshipType === 'supports';

      if (aContradicts || explicitContradiction) {
        pairs.push({ citationA: a, citationB: b });
      }
    }
  }

  return pairs;
}
