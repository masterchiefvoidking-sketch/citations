import { describe, it, expect } from 'vitest';
import {
  createReference,
  linkEvidence,
  linkClaim,
  findBrokenReferences,
  markReferenceBroken,
  markReferenceResolved,
} from '../src/reference.js';
import { createCitation } from '../src/citation.js';

describe('createReference', () => {
  it('creates an active reference between objects', () => {
    const ref = createReference({
      sourceId: 'doc-1',
      targetId: 'claim-1',
      relationshipType: 'supports',
      metadata: { page: 42 },
    });

    expect(ref.id).toBeTruthy();
    expect(ref.sourceId).toBe('doc-1');
    expect(ref.targetId).toBe('claim-1');
    expect(ref.relationshipType).toBe('supports');
    expect(ref.status).toBe('active');
    expect(ref.metadata.page).toBe(42);
  });
});

describe('linkEvidence', () => {
  it('links evidence to a citation', () => {
    const link = linkEvidence({
      citationId: 'cit-1',
      evidenceObjectId: 'evidence-1',
      relationshipType: 'supports',
      evidenceLevel: 'primary',
      confidence: 0.85,
    });

    expect(link.citationId).toBe('cit-1');
    expect(link.evidenceObjectId).toBe('evidence-1');
    expect(link.relationshipType).toBe('supports');
    expect(link.evidenceLevel).toBe('primary');
    expect(link.confidence).toBe(0.85);
  });
});

describe('linkClaim', () => {
  it('updates citation target to link a claim', () => {
    const citation = createCitation({
      sourceObjectId: 'source-1',
      targetObjectId: 'old-claim',
      relationshipType: 'supports',
    });

    const updated = linkClaim(citation, {
      citationId: citation.id,
      claimObjectId: 'new-claim',
      relationshipType: 'extends',
    });

    expect(updated.targetObjectId).toBe('new-claim');
    expect(updated.relationshipType).toBe('extends');
    expect(updated.metadata.linkedClaimAt).toBeTruthy();
  });
});

describe('findBrokenReferences', () => {
  it('detects references with missing source or target', () => {
    const registry = {
      has: (id: string) => ['doc-1', 'claim-1'].includes(id),
    };

    const good = createReference({
      sourceId: 'doc-1',
      targetId: 'claim-1',
      relationshipType: 'supports',
    });
    const bad = createReference({
      sourceId: 'doc-1',
      targetId: 'missing-claim',
      relationshipType: 'supports',
    });
    const marked = markReferenceBroken(
      createReference({
        sourceId: 'doc-1',
        targetId: 'claim-1',
        relationshipType: 'references',
      }),
    );

    const broken = findBrokenReferences([good, bad, marked], registry);
    expect(broken).toHaveLength(2);
    expect(broken.map((r) => r.id)).toContain(bad.id);
    expect(broken.map((r) => r.id)).toContain(marked.id);
  });

  it('marks and resolves reference status', () => {
    const ref = createReference({
      sourceId: 'a',
      targetId: 'b',
      relationshipType: 'related_to',
    });

    const broken = markReferenceBroken(ref);
    expect(broken.status).toBe('broken');

    const resolved = markReferenceResolved(broken);
    expect(resolved.status).toBe('resolved');
  });
});
