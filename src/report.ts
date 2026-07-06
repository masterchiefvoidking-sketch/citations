import type {
  CitationHealth,
  CitationHealthIssue,
  CitationReport,
  CitationStatus,
  CitationStore,
  Reference,
} from './types.js';
import { findBrokenReferences } from './reference.js';
import { findContradictoryPairs } from './graph.js';
import { validateAllCitations } from './validate.js';
import { CITATION_STATUSES } from './citation.js';

/** Calculate aggregate health metrics for a citation store. */
export function calculateCitationHealth(store: CitationStore): CitationHealth {
  const issues: CitationHealthIssue[] = [];
  const registry = store.registry ?? { has: () => true };

  const brokenRefs = findBrokenReferences(store.references, registry);
  for (const ref of brokenRefs) {
    issues.push({
      type: 'broken_reference',
      severity: 'error',
      message: `Broken reference from ${ref.sourceId} to ${ref.targetId}`,
      referenceId: ref.id,
    });
  }

  const validationResults = validateAllCitations(store);
  for (const [citationId, result] of validationResults) {
    for (const error of result.errors) {
      const type = error.includes('Source object')
        ? 'missing_source'
        : error.includes('Target object')
          ? 'missing_target'
          : 'broken_reference';
      issues.push({
        type,
        severity: 'error',
        message: error,
        citationId,
      });
    }
    for (const warning of result.warnings) {
      if (warning.includes('confidence')) {
        issues.push({
          type: 'low_confidence',
          severity: 'warning',
          message: warning,
          citationId,
        });
      }
    }
  }

  const contradictory = findContradictoryPairs(store);
  for (const { citationA, citationB } of contradictory) {
    issues.push({
      type: 'contradictory_evidence',
      severity: 'info',
      message: `Contradictory evidence for target ${citationA.targetObjectId}`,
      citationId: citationA.id,
    });
    issues.push({
      type: 'contradictory_evidence',
      severity: 'info',
      message: `Contradictory evidence for target ${citationB.targetObjectId}`,
      citationId: citationB.id,
    });
  }

  const verifiedCount = store.citations.filter(
    (c) => c.status === 'verified',
  ).length;
  const draftCount = store.citations.filter(
    (c) => c.status === 'draft',
  ).length;
  const deprecatedCount = store.citations.filter(
    (c) => c.status === 'deprecated' || c.status === 'superseded',
  ).length;

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const totalCitations = store.citations.length;

  let score = 100;
  if (totalCitations > 0) {
    score -= (errorCount / totalCitations) * 40;
    score -= (warningCount / totalCitations) * 15;
    score -= (draftCount / totalCitations) * 10;
    score -= (brokenRefs.length / Math.max(store.references.length, 1)) * 25;
    score = Math.max(0, Math.min(100, Math.round(score)));
  } else {
    score = 100;
  }

  return {
    score,
    totalCitations,
    verifiedCount,
    brokenReferenceCount: brokenRefs.length,
    draftCount,
    deprecatedCount,
    issues,
  };
}

/** Generate a full citation system report. */
export function generateCitationReport(store: CitationStore): CitationReport {
  const byStatus = emptyStatusCounts();
  for (const citation of store.citations) {
    byStatus[citation.status] += 1;
  }

  const registry = store.registry ?? { has: () => true };
  const brokenReferences = findBrokenReferences(store.references, registry);
  const health = calculateCitationHealth(store);

  const warnings: string[] = [];
  if (health.draftCount > 0) {
    warnings.push(`${health.draftCount} citation(s) remain in draft status`);
  }
  if (health.brokenReferenceCount > 0) {
    warnings.push(
      `${health.brokenReferenceCount} broken reference(s) detected`,
    );
  }
  const contradictory = findContradictoryPairs(store);
  if (contradictory.length > 0) {
    warnings.push(
      `${contradictory.length} contradictory evidence pair(s) present`,
    );
  }

  return {
    generatedAt: new Date().toISOString(),
    totalCitations: store.citations.length,
    byStatus,
    health,
    brokenReferences,
    warnings,
  };
}

function emptyStatusCounts(): Record<CitationStatus, number> {
  const counts = {} as Record<CitationStatus, number>;
  for (const status of CITATION_STATUSES) {
    counts[status] = 0;
  }
  return counts;
}

/** Export broken references as a standalone list (convenience wrapper). */
export function exportBrokenReferences(store: CitationStore): Reference[] {
  const registry = store.registry ?? { has: () => true };
  return findBrokenReferences(store.references, registry);
}
