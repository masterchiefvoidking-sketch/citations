import { describe, it, expect } from 'vitest';
import { validateCitation, validateAllCitations } from '../src/validate.js';
import { createCitation } from '../src/citation.js';
import type { CitationStore } from '../src/types.js';

describe('validateCitation', () => {
  it('passes a valid citation', () => {
    const citation = createCitation({
      sourceObjectId: 'source-1',
      targetObjectId: 'claim-1',
      relationshipType: 'supports',
      status: 'verified',
      confidence: 0.8,
    });

    const registry = { has: () => true };
    const result = validateCitation(citation, registry);

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('fails when source equals target', () => {
    const citation = createCitation({
      sourceObjectId: 'same',
      targetObjectId: 'same',
      relationshipType: 'supports',
    });

    const result = validateCitation(citation);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('must differ'))).toBe(true);
  });

  it('fails when objects are missing from registry', () => {
    const citation = createCitation({
      sourceObjectId: 'missing-source',
      targetObjectId: 'missing-target',
      relationshipType: 'references',
    });

    const registry = { has: () => false };
    const result = validateCitation(citation, registry);

    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(2);
  });

  it('warns on low confidence and high-confidence drafts', () => {
    const lowConf = createCitation({
      sourceObjectId: 's',
      targetObjectId: 't',
      relationshipType: 'supports',
      confidence: 0.1,
    });
    const highDraft = createCitation({
      sourceObjectId: 's2',
      targetObjectId: 't2',
      relationshipType: 'supports',
      confidence: 0.95,
      status: 'draft',
    });

    expect(validateCitation(lowConf).warnings.length).toBeGreaterThan(0);
    expect(validateCitation(highDraft).warnings.length).toBeGreaterThan(0);
  });
});

describe('validateAllCitations', () => {
  it('validates every citation in a store', () => {
    const c1 = createCitation({
      sourceObjectId: 's',
      targetObjectId: 't',
      relationshipType: 'supports',
    });
    const c2 = createCitation({
      sourceObjectId: 'x',
      targetObjectId: 'x',
      relationshipType: 'contradicts',
    });

    const store: CitationStore = {
      citations: [c1, c2],
      references: [],
      evidenceLinks: [],
      sourceReferences: [],
      collections: [],
    };

    const results = validateAllCitations(store);
    expect(results.size).toBe(2);
    expect(results.get(c1.id)?.valid).toBe(true);
    expect(results.get(c2.id)?.valid).toBe(false);
  });
});
