import { describe, it, expect } from 'vitest';
import {
  buildTraceabilityFields,
  clampConfidence,
  isValidRelationshipType,
  isValidEvidenceLevel,
  touchTraceability,
  RELATIONSHIP_TYPES,
  EVIDENCE_LEVELS,
} from '../src/traceability.js';

describe('buildTraceabilityFields', () => {
  it('builds complete traceability fields', () => {
    const fields = buildTraceabilityFields({
      sourceObjectId: 'source-1',
      targetObjectId: 'target-1',
      relationshipType: 'derived_from',
      evidenceLevel: 'secondary',
      confidence: 0.75,
      metadata: { key: 'value' },
      now: '2026-01-01T00:00:00.000Z',
    });

    expect(fields.sourceObjectId).toBe('source-1');
    expect(fields.targetObjectId).toBe('target-1');
    expect(fields.relationshipType).toBe('derived_from');
    expect(fields.evidenceLevel).toBe('secondary');
    expect(fields.confidence).toBe(0.75);
    expect(fields.createdAt).toBe('2026-01-01T00:00:00.000Z');
    expect(fields.updatedAt).toBe('2026-01-01T00:00:00.000Z');
    expect(fields.metadata.key).toBe('value');
  });

  it('applies defaults', () => {
    const fields = buildTraceabilityFields({
      sourceObjectId: 's',
      targetObjectId: 't',
      relationshipType: 'related_to',
    });

    expect(fields.evidenceLevel).toBe('unknown');
    expect(fields.confidence).toBe(0.5);
    expect(fields.metadata).toEqual({});
  });
});

describe('clampConfidence', () => {
  it('clamps values to 0–1', () => {
    expect(clampConfidence(-0.5)).toBe(0);
    expect(clampConfidence(1.5)).toBe(1);
    expect(clampConfidence(0.7)).toBe(0.7);
  });
});

describe('validation helpers', () => {
  it('validates relationship types', () => {
    expect(RELATIONSHIP_TYPES).toHaveLength(8);
    expect(isValidRelationshipType('supports')).toBe(true);
    expect(isValidRelationshipType('invalid')).toBe(false);
  });

  it('validates evidence levels', () => {
    expect(EVIDENCE_LEVELS).toHaveLength(5);
    expect(isValidEvidenceLevel('primary')).toBe(true);
    expect(isValidEvidenceLevel('invalid')).toBe(false);
  });
});

describe('touchTraceability', () => {
  it('updates fields and timestamp', () => {
    const original = buildTraceabilityFields({
      sourceObjectId: 's',
      targetObjectId: 't',
      relationshipType: 'supports',
      now: '2026-01-01T00:00:00.000Z',
    });

    const updated = touchTraceability(
      original,
      { confidence: 0.95, relationshipType: 'extends' },
      '2026-06-01T00:00:00.000Z',
    );

    expect(updated.confidence).toBe(0.95);
    expect(updated.relationshipType).toBe('extends');
    expect(updated.updatedAt).toBe('2026-06-01T00:00:00.000Z');
    expect(updated.createdAt).toBe('2026-01-01T00:00:00.000Z');
  });
});
