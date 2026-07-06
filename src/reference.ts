import { randomUUID } from 'node:crypto';
import type {
  CreateReferenceInput,
  EvidenceLink,
  LinkClaimInput,
  LinkEvidenceInput,
  Reference,
  ReferenceStatus,
} from './types.js';
import {
  DEFAULT_CONFIDENCE,
  DEFAULT_EVIDENCE_LEVEL,
  buildTraceabilityFields,
} from './traceability.js';

/** Create a directed reference between two knowledge objects. */
export function createReference(input: CreateReferenceInput): Reference {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    sourceId: input.sourceId,
    targetId: input.targetId,
    relationshipType: input.relationshipType,
    status: 'active',
    createdAt: now,
    updatedAt: now,
    metadata: input.metadata ?? {},
  };
}

/** Link a piece of evidence to an existing citation. */
export function linkEvidence(input: LinkEvidenceInput): EvidenceLink {
  const fields = buildTraceabilityFields({
    sourceObjectId: input.citationId,
    targetObjectId: input.evidenceObjectId,
    relationshipType: input.relationshipType ?? 'supports',
    evidenceLevel: input.evidenceLevel ?? DEFAULT_EVIDENCE_LEVEL,
    confidence: input.confidence ?? DEFAULT_CONFIDENCE,
    metadata: input.metadata,
  });

  return {
    id: randomUUID(),
    citationId: input.citationId,
    evidenceObjectId: input.evidenceObjectId,
    relationshipType: fields.relationshipType,
    evidenceLevel: fields.evidenceLevel,
    confidence: fields.confidence,
    createdAt: fields.createdAt,
    updatedAt: fields.updatedAt,
    metadata: fields.metadata,
  };
}

/** Link a claim (target knowledge object) to a citation by updating its target. */
export function linkClaim(
  citation: { id: string; targetObjectId: string; relationshipType: import('./types.js').RelationshipType; metadata: Record<string, unknown>; updatedAt: string },
  input: LinkClaimInput,
): typeof citation {
  return {
    ...citation,
    targetObjectId: input.claimObjectId,
    relationshipType: input.relationshipType ?? citation.relationshipType,
    metadata: {
      ...citation.metadata,
      ...(input.metadata ?? {}),
      linkedClaimAt: new Date().toISOString(),
    },
    updatedAt: new Date().toISOString(),
  };
}

/** Mark a reference as broken when its target cannot be resolved. */
export function markReferenceBroken(reference: Reference): Reference {
  return {
    ...reference,
    status: 'broken' as ReferenceStatus,
    updatedAt: new Date().toISOString(),
  };
}

/** Mark a reference as resolved after repair. */
export function markReferenceResolved(reference: Reference): Reference {
  return {
    ...reference,
    status: 'resolved',
    updatedAt: new Date().toISOString(),
  };
}

/** Find references whose source or target is not in the registry. */
export function findBrokenReferences(
  references: Reference[],
  registry: { has(objectId: string): boolean },
): Reference[] {
  return references.filter(
    (ref) =>
      ref.status === 'broken' ||
      !registry.has(ref.sourceId) ||
      !registry.has(ref.targetId),
  );
}
