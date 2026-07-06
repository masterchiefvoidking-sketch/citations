import { describe, it, expect } from 'vitest';
import {
  calculateCitationHealth,
  generateCitationReport,
  exportBrokenReferences,
} from '../src/report.js';
import { createCitation } from '../src/citation.js';
import { createReference } from '../src/reference.js';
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

describe('calculateCitationHealth', () => {
  it('returns perfect score for healthy corpus', () => {
    const citation = createCitation({
      sourceObjectId: 's',
      targetObjectId: 't',
      relationshipType: 'supports',
      status: 'verified',
      confidence: 0.9,
    });

    const store = makeStore({
      citations: [citation],
      registry: { has: () => true },
    });

    const health = calculateCitationHealth(store);
    expect(health.score).toBeGreaterThanOrEqual(80);
    expect(health.verifiedCount).toBe(1);
    expect(health.brokenReferenceCount).toBe(0);
  });

  it('penalizes broken references and drafts', () => {
    const draft = createCitation({
      sourceObjectId: 's',
      targetObjectId: 't',
      relationshipType: 'supports',
      status: 'draft',
      confidence: 0.1,
    });
    const badRef = createReference({
      sourceId: 'missing',
      targetId: 'also-missing',
      relationshipType: 'references',
    });

    const store = makeStore({
      citations: [draft],
      references: [badRef],
      registry: { has: () => false },
    });

    const health = calculateCitationHealth(store);
    expect(health.score).toBeLessThan(80);
    expect(health.draftCount).toBe(1);
    expect(health.brokenReferenceCount).toBeGreaterThan(0);
    expect(health.issues.length).toBeGreaterThan(0);
  });
});

describe('generateCitationReport', () => {
  it('produces a full report with status breakdown', () => {
    const verified = createCitation({
      sourceObjectId: 's1',
      targetObjectId: 't1',
      relationshipType: 'supports',
      status: 'verified',
    });
    const draft = createCitation({
      sourceObjectId: 's2',
      targetObjectId: 't2',
      relationshipType: 'references',
      status: 'draft',
    });

    const store = makeStore({
      citations: [verified, draft],
      registry: { has: () => true },
    });

    const report = generateCitationReport(store);
    expect(report.totalCitations).toBe(2);
    expect(report.byStatus.verified).toBe(1);
    expect(report.byStatus.draft).toBe(1);
    expect(report.health).toBeDefined();
    expect(report.generatedAt).toBeTruthy();
  });
});

describe('exportBrokenReferences', () => {
  it('exports broken references from store', () => {
    const ref = createReference({
      sourceId: 'gone',
      targetId: 'also-gone',
      relationshipType: 'derived_from',
    });

    const store = makeStore({
      references: [ref],
      registry: { has: () => false },
    });

    const broken = exportBrokenReferences(store);
    expect(broken).toHaveLength(1);
    expect(broken[0]?.id).toBe(ref.id);
  });
});
