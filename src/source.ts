import { randomUUID } from 'node:crypto';
import type { CitationStyle, Metadata, SourceReference } from './types.js';

/** Citation styles modeled for future formatting adapters. */
export const CITATION_STYLES: readonly CitationStyle[] = [
  'apa',
  'mla',
  'chicago',
  'ieee',
  'custom',
] as const;

export interface CreateSourceReferenceInput {
  sourceObjectId: string;
  sourceType: string;
  locator?: string;
  title?: string;
  metadata?: Metadata;
}

/** Create a pointer to a source object without duplicating its content. */
export function createSourceReference(
  input: CreateSourceReferenceInput,
): SourceReference {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    sourceObjectId: input.sourceObjectId,
    sourceType: input.sourceType,
    locator: input.locator,
    title: input.title,
    createdAt: now,
    updatedAt: now,
    metadata: input.metadata ?? {},
  };
}

/** Check whether a style identifier is supported by the style model. */
export function isValidCitationStyle(value: string): value is CitationStyle {
  return (CITATION_STYLES as readonly string[]).includes(value);
}

/** Describe a citation style for adapter implementations (no formatting). */
export function describeCitationStyle(style: CitationStyle): {
  id: CitationStyle;
  name: string;
  adapterRequired: boolean;
} {
  const names: Record<CitationStyle, string> = {
    apa: 'American Psychological Association',
    mla: 'Modern Language Association',
    chicago: 'Chicago Manual of Style',
    ieee: 'Institute of Electrical and Electronics Engineers',
    custom: 'Custom Ecosystem Style',
  };

  return {
    id: style,
    name: names[style],
    adapterRequired: true,
  };
}
