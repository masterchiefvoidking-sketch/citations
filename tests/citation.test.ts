import { describe, it, expect } from 'vitest';
import {
  createCitation,
  createCitationCollection,
  updateCitationStatus,
  addCitationToCollection,
  CITATION_STATUSES,
} from '../src/citation.js';

describe('createCitation', () => {
  it('creates a citation with draft status by default', () => {
    const citation = createCitation({
      sourceObjectId: 'source-1',
      targetObjectId: 'claim-1',
      relationshipType: 'supports',
    });

    expect(citation.id).toBeTruthy();
    expect(citation.status).toBe('draft');
    expect(citation.sourceObjectId).toBe('source-1');
    expect(citation.targetObjectId).toBe('claim-1');
    expect(citation.relationshipType).toBe('supports');
    expect(citation.evidenceLevel).toBe('unknown');
    expect(citation.confidence).toBe(0.5);
    expect(citation.createdAt).toBeTruthy();
    expect(citation.updatedAt).toBeTruthy();
  });

  it('accepts optional fields', () => {
    const citation = createCitation({
      sourceObjectId: 'source-1',
      targetObjectId: 'claim-1',
      relationshipType: 'contradicts',
      evidenceLevel: 'primary',
      confidence: 0.9,
      status: 'verified',
      label: 'Key dispute',
      styleHint: 'apa',
      metadata: { note: 'test' },
    });

    expect(citation.status).toBe('verified');
    expect(citation.evidenceLevel).toBe('primary');
    expect(citation.confidence).toBe(0.9);
    expect(citation.label).toBe('Key dispute');
    expect(citation.styleHint).toBe('apa');
    expect(citation.metadata.note).toBe('test');
  });
});

describe('citation lifecycle', () => {
  it('transitions through statuses', () => {
    let citation = createCitation({
      sourceObjectId: 's',
      targetObjectId: 't',
      relationshipType: 'supports',
    });

    expect(citation.status).toBe('draft');

    citation = updateCitationStatus(citation, 'verified');
    expect(citation.status).toBe('verified');

    citation = updateCitationStatus(citation, 'superseded');
    expect(citation.status).toBe('superseded');

    citation = updateCitationStatus(citation, 'deprecated');
    expect(citation.status).toBe('deprecated');

    citation = updateCitationStatus(citation, 'archived');
    expect(citation.status).toBe('archived');
  });

  it('covers all citation statuses', () => {
    expect(CITATION_STATUSES).toEqual([
      'draft',
      'verified',
      'superseded',
      'deprecated',
      'archived',
    ]);
  });
});

describe('createCitationCollection', () => {
  it('creates a collection and adds citations', () => {
    const c1 = createCitation({
      sourceObjectId: 's1',
      targetObjectId: 't1',
      relationshipType: 'supports',
    });
    const c2 = createCitation({
      sourceObjectId: 's2',
      targetObjectId: 't2',
      relationshipType: 'references',
    });

    let collection = createCitationCollection('My Collection', [c1.id], {
      description: 'Test collection',
    });

    expect(collection.name).toBe('My Collection');
    expect(collection.citationIds).toEqual([c1.id]);

    collection = addCitationToCollection(collection, c2.id);
    expect(collection.citationIds).toEqual([c1.id, c2.id]);

    collection = addCitationToCollection(collection, c2.id);
    expect(collection.citationIds).toHaveLength(2);
  });
});
