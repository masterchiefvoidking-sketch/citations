import type {
  EvidenceLevel,
  Metadata,
  RelationshipType,
  TraceabilityFields,
} from './types.js';

/** Default evidence level when none is specified. */
export const DEFAULT_EVIDENCE_LEVEL: EvidenceLevel = 'unknown';

/** Default confidence when none is specified (0–1). */
export const DEFAULT_CONFIDENCE = 0.5;

/** Minimum allowed confidence value. */
export const MIN_CONFIDENCE = 0;

/** Maximum allowed confidence value. */
export const MAX_CONFIDENCE = 1;

/** All supported relationship types. */
export const RELATIONSHIP_TYPES: readonly RelationshipType[] = [
  'supports',
  'contradicts',
  'extends',
  'references',
  'summarizes',
  'derived_from',
  'related_to',
  'supersedes',
] as const;

/** All supported evidence levels. */
export const EVIDENCE_LEVELS: readonly EvidenceLevel[] = [
  'primary',
  'secondary',
  'tertiary',
  'anecdotal',
  'unknown',
] as const;

export interface BuildTraceabilityInput {
  sourceObjectId: string;
  targetObjectId: string;
  relationshipType: RelationshipType;
  evidenceLevel?: EvidenceLevel;
  confidence?: number;
  metadata?: Metadata;
  now?: string;
}

/** Build core traceability fields with timestamps and defaults. */
export function buildTraceabilityFields(
  input: BuildTraceabilityInput,
): TraceabilityFields {
  const now = input.now ?? new Date().toISOString();
  const confidence = clampConfidence(
    input.confidence ?? DEFAULT_CONFIDENCE,
  );

  return {
    sourceObjectId: input.sourceObjectId,
    targetObjectId: input.targetObjectId,
    relationshipType: input.relationshipType,
    evidenceLevel: input.evidenceLevel ?? DEFAULT_EVIDENCE_LEVEL,
    confidence,
    createdAt: now,
    updatedAt: now,
    metadata: input.metadata ?? {},
  };
}

/** Clamp confidence to the valid 0–1 range. */
export function clampConfidence(value: number): number {
  if (value < MIN_CONFIDENCE) return MIN_CONFIDENCE;
  if (value > MAX_CONFIDENCE) return MAX_CONFIDENCE;
  return value;
}

/** Check whether a relationship type is supported. */
export function isValidRelationshipType(
  value: string,
): value is RelationshipType {
  return (RELATIONSHIP_TYPES as readonly string[]).includes(value);
}

/** Check whether an evidence level is supported. */
export function isValidEvidenceLevel(value: string): value is EvidenceLevel {
  return (EVIDENCE_LEVELS as readonly string[]).includes(value);
}

/** Produce an updated copy of traceability fields with a new timestamp. */
export function touchTraceability<T extends TraceabilityFields>(
  fields: T,
  updates: Partial<
    Pick<
      TraceabilityFields,
      | 'relationshipType'
      | 'evidenceLevel'
      | 'confidence'
      | 'metadata'
      | 'sourceObjectId'
      | 'targetObjectId'
    >
  >,
  now?: string,
): T {
  const timestamp = now ?? new Date().toISOString();
  return {
    ...fields,
    ...updates,
    confidence:
      updates.confidence !== undefined
        ? clampConfidence(updates.confidence)
        : fields.confidence,
    metadata: updates.metadata ?? fields.metadata,
    updatedAt: timestamp,
  };
}
