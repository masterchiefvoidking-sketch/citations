import { describe, it, expect } from 'vitest';
import {
  generateCitationGraph,
  findCitationsForObject,
  findContradictoryPairs,
} from '../src/graph.js';
import { createCitation } from '../src/citation.js';
import { createReference, linkEvidence } from '../src/reference.js';
import type { CitationStore } from '../src/types.js';

function makeStore(overrides: Partial<CitationStore> = {}): CitationStore {
  return {
    citations: [],
    references: [],
    evidenceLinks: [],
    sourceReferences: [],
    collections: [],
    ...overrides,
  };
}

describe('generateCitationGraph', () => {
  it('builds nodes and edges from citations and references', () => {
    const c1 = createCitation({
      sourceObjectId: 'source-a',
      targetObjectId: 'claim-x',
      relationshipType: 'supports',
      label: 'Citation A',
    });
    const c2 = createCitation({
      sourceObjectId: 'source-b',
      targetObjectId: 'claim-x',
      relationshipType: 'contradicts',
    });
    const ref = createReference({
      sourceId: 'source-c',
      targetId: 'claim-y',
      relationshipType: 'references',
    });
    const evidence = linkEvidence({
      citationId: c1.id,
      evidenceObjectId: 'evidence-1',
    });

    const store = makeStore({
      citations: [c1, c2],
      references: [ref],
      evidenceLinks: [evidence],
    });

    const graph = generateCitationGraph(store);

    expect(graph.nodes.length).toBeGreaterThan(0);
    expect(graph.edges.length).toBeGreaterThan(0);
    expect(graph.generatedAt).toBeTruthy();

    const citationNode = graph.nodes.find((n) => n.id === c1.id);
    expect(citationNode?.type).toBe('citation');
    expect(citationNode?.label).toBe('Citation A');

    const evidenceNode = graph.nodes.find(
      (n) => n.id === 'evidence-1',
    );
    expect(evidenceNode?.type).toBe('evidence');
  });
});

describe('findCitationsForObject', () => {
  it('finds citations by source, target, or evidence', () => {
    const c1 = createCitation({
      sourceObjectId: 'obj-a',
      targetObjectId: 'claim-1',
      relationshipType: 'supports',
    });
    const c2 = createCitation({
      sourceObjectId: 'obj-b',
      targetObjectId: 'claim-2',
      relationshipType: 'references',
    });
    const evidence = linkEvidence({
      citationId: c2.id,
      evidenceObjectId: 'obj-c',
    });

    const store = makeStore({
      citations: [c1, c2],
      evidenceLinks: [evidence],
    });

    expect(findCitationsForObject(store, 'obj-a')).toHaveLength(1);
    expect(findCitationsForObject(store, 'claim-2')).toHaveLength(1);
    expect(findCitationsForObject(store, 'obj-c')).toHaveLength(1);
  });
});

describe('findContradictoryPairs', () => {
  it('detects contradictory evidence for the same target', () => {
    const supporting = createCitation({
      sourceObjectId: 'src-1',
      targetObjectId: 'claim-z',
      relationshipType: 'supports',
    });
    const contradicting = createCitation({
      sourceObjectId: 'src-2',
      targetObjectId: 'claim-z',
      relationshipType: 'contradicts',
    });

    const store = makeStore({
      citations: [supporting, contradicting],
    });

    const pairs = findContradictoryPairs(store);
    expect(pairs).toHaveLength(1);
    expect(pairs[0]?.citationA.targetObjectId).toBe('claim-z');
  });
});
