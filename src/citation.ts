import { randomUUID } from 'node:crypto';
import type {
  Citation,
  CitationCollection,
  CitationStatus,
  CreateCitationInput,
} from './types.js';
import { buildTraceabilityFields } from './traceability.js';

/** All valid citation lifecycle statuses. */
export const CITATION_STATUSES: readonly CitationStatus[] = [
  'draft',
  'verified',
  'superseded',
  'deprecated',
  'archived',
] as const;

/** Create a new citation with traceability metadata. */
export function createCitation(input: CreateCitationInput): Citation {
  const fields = buildTraceabilityFields({
    sourceObjectId: input.sourceObjectId,
    targetObjectId: input.targetObjectId,
    relationshipType: input.relationshipType,
    evidenceLevel: input.evidenceLevel,
    confidence: input.confidence,
    metadata: input.metadata,
  });

  return {
    id: randomUUID(),
    status: input.status ?? 'draft',
    label: input.label,
    styleHint: input.styleHint,
    ...fields,
  };
}

/** Create a named collection of citations. */
export function createCitationCollection(
  name: string,
  citationIds: string[] = [],
  options?: { description?: string; metadata?: Record<string, unknown> },
): CitationCollection {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    name,
    description: options?.description,
    citationIds: [...citationIds],
    createdAt: now,
    updatedAt: now,
    metadata: options?.metadata ?? {},
  };
}

/** Update a citation's lifecycle status. */
export function updateCitationStatus(
  citation: Citation,
  status: CitationStatus,
): Citation {
  return {
    ...citation,
    status,
    updatedAt: new Date().toISOString(),
  };
}

/** Add a citation ID to a collection, returning a new collection instance. */
export function addCitationToCollection(
  collection: CitationCollection,
  citationId: string,
): CitationCollection {
  if (collection.citationIds.includes(citationId)) {
    return collection;
  }
  return {
    ...collection,
    citationIds: [...collection.citationIds, citationId],
    updatedAt: new Date().toISOString(),
  };
}
