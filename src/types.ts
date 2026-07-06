/** Lifecycle status for a citation. */
export type CitationStatus =
  | 'draft'
  | 'verified'
  | 'superseded'
  | 'deprecated'
  | 'archived';

/** How one knowledge object relates to another. */
export type RelationshipType =
  | 'supports'
  | 'contradicts'
  | 'extends'
  | 'references'
  | 'summarizes'
  | 'derived_from'
  | 'related_to'
  | 'supersedes';

/** Strength or tier of evidence backing a link. */
export type EvidenceLevel =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'anecdotal'
  | 'unknown';

/** Reference resolution state. */
export type ReferenceStatus = 'active' | 'broken' | 'resolved';

/** Citation style identifiers — modeled for future formatting adapters. */
export type CitationStyle = 'apa' | 'mla' | 'chicago' | 'ieee' | 'custom';

/** Arbitrary metadata bag used across entities. */
export type Metadata = Record<string, unknown>;

/** Core traceability fields shared by citations and links. */
export interface TraceabilityFields {
  sourceObjectId: string;
  targetObjectId: string;
  relationshipType: RelationshipType;
  evidenceLevel: EvidenceLevel;
  confidence: number;
  createdAt: string;
  updatedAt: string;
  metadata: Metadata;
}

/** A traceable link between a claim and its supporting source. */
export interface Citation extends TraceabilityFields {
  id: string;
  status: CitationStatus;
  label?: string;
  styleHint?: CitationStyle;
}

/** Input for creating a new citation. */
export interface CreateCitationInput {
  sourceObjectId: string;
  targetObjectId: string;
  relationshipType: RelationshipType;
  evidenceLevel?: EvidenceLevel;
  confidence?: number;
  status?: CitationStatus;
  label?: string;
  styleHint?: CitationStyle;
  metadata?: Metadata;
}

/** A named group of related citations. */
export interface CitationCollection {
  id: string;
  name: string;
  description?: string;
  citationIds: string[];
  createdAt: string;
  updatedAt: string;
  metadata: Metadata;
}

/** A directed reference between two knowledge objects. */
export interface Reference {
  id: string;
  sourceId: string;
  targetId: string;
  relationshipType: RelationshipType;
  status: ReferenceStatus;
  createdAt: string;
  updatedAt: string;
  metadata: Metadata;
}

/** Input for creating a new reference. */
export interface CreateReferenceInput {
  sourceId: string;
  targetId: string;
  relationshipType: RelationshipType;
  metadata?: Metadata;
}

/** A pointer to an external or internal source object. */
export interface SourceReference {
  id: string;
  sourceObjectId: string;
  sourceType: string;
  locator?: string;
  title?: string;
  createdAt: string;
  updatedAt: string;
  metadata: Metadata;
}

/** A link between a citation and a piece of evidence. */
export interface EvidenceLink {
  id: string;
  citationId: string;
  evidenceObjectId: string;
  relationshipType: RelationshipType;
  evidenceLevel: EvidenceLevel;
  confidence: number;
  createdAt: string;
  updatedAt: string;
  metadata: Metadata;
}

/** Input for linking evidence to a citation. */
export interface LinkEvidenceInput {
  citationId: string;
  evidenceObjectId: string;
  relationshipType?: RelationshipType;
  evidenceLevel?: EvidenceLevel;
  confidence?: number;
  metadata?: Metadata;
}

/** Input for linking a claim (target) to a citation. */
export interface LinkClaimInput {
  citationId: string;
  claimObjectId: string;
  relationshipType?: RelationshipType;
  metadata?: Metadata;
}

/** A node in a citation graph. */
export interface CitationGraphNode {
  id: string;
  type: 'citation' | 'source' | 'target' | 'evidence';
  label?: string;
}

/** An edge in a citation graph. */
export interface CitationGraphEdge {
  id: string;
  from: string;
  to: string;
  relationshipType: RelationshipType;
}

/** A graph of citations and their relationships. */
export interface CitationGraph {
  nodes: CitationGraphNode[];
  edges: CitationGraphEdge[];
  generatedAt: string;
}

/** Severity of a health issue. */
export type HealthIssueSeverity = 'info' | 'warning' | 'error';

/** Type of health issue detected in the citation system. */
export type HealthIssueType =
  | 'broken_reference'
  | 'missing_source'
  | 'missing_target'
  | 'low_confidence'
  | 'contradictory_evidence';

/** A single health issue. */
export interface CitationHealthIssue {
  type: HealthIssueType;
  severity: HealthIssueSeverity;
  message: string;
  citationId?: string;
  referenceId?: string;
}

/** Aggregate health metrics for a citation corpus. */
export interface CitationHealth {
  score: number;
  totalCitations: number;
  verifiedCount: number;
  brokenReferenceCount: number;
  draftCount: number;
  deprecatedCount: number;
  issues: CitationHealthIssue[];
}

/** A summary report of citation system state. */
export interface CitationReport {
  generatedAt: string;
  totalCitations: number;
  byStatus: Record<CitationStatus, number>;
  health: CitationHealth;
  brokenReferences: Reference[];
  warnings: string[];
}

/** Registry of known knowledge object IDs for validation. */
export interface KnowledgeRegistry {
  has(objectId: string): boolean;
}

/** Result of validating a single citation. */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/** In-memory store used by graph and report functions. */
export interface CitationStore {
  citations: Citation[];
  references: Reference[];
  evidenceLinks: EvidenceLink[];
  sourceReferences: SourceReference[];
  collections: CitationCollection[];
  registry?: KnowledgeRegistry;
}
