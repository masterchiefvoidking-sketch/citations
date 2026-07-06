import { describe, it, expect } from 'vitest';
import {
  createSourceReference,
  isValidCitationStyle,
  describeCitationStyle,
  CITATION_STYLES,
} from '../src/source.js';

describe('createSourceReference', () => {
  it('creates a pointer to a source without duplicating content', () => {
    const ref = createSourceReference({
      sourceObjectId: 'lib:paper-123',
      sourceType: 'library.document',
      locator: 'page:42',
      title: 'Foundations of Traceability',
    });

    expect(ref.id).toBeTruthy();
    expect(ref.sourceObjectId).toBe('lib:paper-123');
    expect(ref.sourceType).toBe('library.document');
    expect(ref.locator).toBe('page:42');
    expect(ref.title).toBe('Foundations of Traceability');
  });
});

describe('citation style model', () => {
  it('lists supported styles without formatting', () => {
    expect(CITATION_STYLES).toEqual([
      'apa',
      'mla',
      'chicago',
      'ieee',
      'custom',
    ]);
  });

  it('validates style identifiers', () => {
    expect(isValidCitationStyle('apa')).toBe(true);
    expect(isValidCitationStyle('invalid')).toBe(false);
  });

  it('describes styles for future adapters', () => {
    const apa = describeCitationStyle('apa');
    expect(apa.id).toBe('apa');
    expect(apa.name).toContain('Psychological');
    expect(apa.adapterRequired).toBe(true);

    const custom = describeCitationStyle('custom');
    expect(custom.name).toContain('Custom');
  });
});
