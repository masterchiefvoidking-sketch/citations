import type {
  Citation,
  CitationStore,
  KnowledgeRegistry,
  ValidationResult,
} from './types.js';
import {
  isValidEvidenceLevel,
  isValidRelationshipType,
  MIN_CONFIDENCE,
  MAX_CONFIDENCE,
} from './traceability.js';
import { CITATION_STATUSES } from './citation.js';
import { isValidCitationStyle } from './source.js';

/** Validate a single citation against structural and registry rules. */
export function validateCitation(
  citation: Citation,
  registry?: KnowledgeRegistry,
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!citation.id) {
    errors.push('Citation must have an id');
  }
  if (!citation.sourceObjectId) {
    errors.push('Citation must have a sourceObjectId');
  }
  if (!citation.targetObjectId) {
    errors.push('Citation must have a targetObjectId');
  }
  if (citation.sourceObjectId === citation.targetObjectId) {
    errors.push('Citation source and target must differ');
  }
  if (!isValidRelationshipType(citation.relationshipType)) {
    errors.push(`Invalid relationship type: ${citation.relationshipType}`);
  }
  if (!isValidEvidenceLevel(citation.evidenceLevel)) {
    errors.push(`Invalid evidence level: ${citation.evidenceLevel}`);
  }
  if (
    citation.confidence < MIN_CONFIDENCE ||
    citation.confidence > MAX_CONFIDENCE
  ) {
    errors.push(
      `Confidence must be between ${MIN_CONFIDENCE} and ${MAX_CONFIDENCE}`,
    );
  }
  if (!(CITATION_STATUSES as readonly string[]).includes(citation.status)) {
    errors.push(`Invalid citation status: ${citation.status}`);
  }
  if (citation.styleHint && !isValidCitationStyle(citation.styleHint)) {
    errors.push(`Invalid citation style: ${citation.styleHint}`);
  }

  if (registry) {
    if (!registry.has(citation.sourceObjectId)) {
      errors.push(`Source object not found: ${citation.sourceObjectId}`);
    }
    if (!registry.has(citation.targetObjectId)) {
      errors.push(`Target object not found: ${citation.targetObjectId}`);
    }
  }

  if (citation.confidence < 0.3) {
    warnings.push('Citation confidence is below 0.3');
  }
  if (citation.status === 'draft' && citation.confidence > 0.8) {
    warnings.push('High-confidence citation remains in draft status');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/** Validate every citation in a store. */
export function validateAllCitations(
  store: CitationStore,
): Map<string, ValidationResult> {
  const results = new Map<string, ValidationResult>();
  for (const citation of store.citations) {
    results.set(citation.id, validateCitation(citation, store.registry));
  }
  return results;
}
