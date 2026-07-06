export type {
  Citation,
  CitationCollection,
  CitationGraph,
  CitationGraphEdge,
  CitationGraphNode,
  CitationHealth,
  CitationHealthIssue,
  CitationReport,
  CitationStatus,
  CitationStore,
  CitationStyle,
  CreateCitationInput,
  CreateReferenceInput,
  EvidenceLevel,
  EvidenceLink,
  HealthIssueSeverity,
  HealthIssueType,
  KnowledgeRegistry,
  LinkClaimInput,
  LinkEvidenceInput,
  Metadata,
  Reference,
  ReferenceStatus,
  RelationshipType,
  SourceReference,
  TraceabilityFields,
  ValidationResult,
} from './types.js';

export {
  CITATION_STATUSES,
  addCitationToCollection,
  createCitation,
  createCitationCollection,
  updateCitationStatus,
} from './citation.js';

export {
  createReference,
  findBrokenReferences,
  linkClaim,
  linkEvidence,
  markReferenceBroken,
  markReferenceResolved,
} from './reference.js';

export {
  CITATION_STYLES,
  createSourceReference,
  describeCitationStyle,
  isValidCitationStyle,
} from './source.js';

export {
  findCitationsForObject,
  findContradictoryPairs,
  generateCitationGraph,
} from './graph.js';

export {
  calculateCitationHealth,
  exportBrokenReferences,
  generateCitationReport,
} from './report.js';

export {
  DEFAULT_CONFIDENCE,
  DEFAULT_EVIDENCE_LEVEL,
  EVIDENCE_LEVELS,
  MAX_CONFIDENCE,
  MIN_CONFIDENCE,
  RELATIONSHIP_TYPES,
  buildTraceabilityFields,
  clampConfidence,
  isValidEvidenceLevel,
  isValidRelationshipType,
  touchTraceability,
} from './traceability.js';

export { validateAllCitations, validateCitation } from './validate.js';
