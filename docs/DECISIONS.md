# Decisions

Architecture and design decisions for the citations knowledge machine.

## D-001: Local-First, No Server

**Decision:** citations is a pure TypeScript library with no server, database, or network layer.

**Rationale:** Traceability logic should be composable and testable without infrastructure. Callers own persistence.

## D-002: No Citation Formatting

**Decision:** Style identifiers (APA, MLA, etc.) are modeled but not rendered.

**Rationale:** Formatting is presentation concern. Keeping it out preserves focus and allows kingdom-specific adapters.

## D-003: Registry-Based Validation

**Decision:** Object existence validation requires a caller-provided `KnowledgeRegistry`.

**Rationale:** citations does not own the knowledge corpus. It validates against whatever registry the caller provides from `knowledge`, `library`, etc.

## D-004: Contradictory Evidence Preserved

**Decision:** The `contradicts` relationship type is first-class. Health reports flag contradictions as informational, not errors.

**Rationale:** Traceability means preserving all evidence, including disagreement. Truth judgment is out of scope.

## D-005: Confidence as 0–1 Float

**Decision:** Confidence is a normalized float, not an enum or percentage string.

**Rationale:** Simple, composable, and compatible with future probabilistic integrations.

## D-006: UUID for Entity IDs

**Decision:** All entities receive `randomUUID()` IDs at creation time.

**Rationale:** No central ID authority needed for local-first operation. Kingdom-specific IDs are used for `sourceObjectId`/`targetObjectId`.

## D-007: Citation vs. Reference Split

**Decision:** Citations carry full traceability; references are lightweight directed edges.

**Rationale:** Not every graph edge needs evidence level and confidence. References support graph connectivity; citations support provenance.

## D-008: In-Memory Store Pattern

**Decision:** Graph and report functions accept a `CitationStore` object, not a database connection.

**Rationale:** Keeps the API simple and testable. Persistence adapters are a future concern.

## D-009: Vitest for Testing

**Decision:** Use Vitest as the test runner.

**Rationale:** Fast, native ESM support, consistent with ecosystem TypeScript tooling.

## D-010: No UI

**Decision:** No frontend, CLI, or visualization components.

**Rationale:** citations is infrastructure. UI belongs in workbench and kingdom frontends.
