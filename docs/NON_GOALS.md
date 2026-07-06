# Non-Goals

citations has a narrow mission: preserve traceability between claims, evidence, and sources. The following are explicitly out of scope.

## Not a Bibliography Manager

citations does not format bibliographies, manage reading lists, or export BibTeX/RIS files. It models citation relationships; formatting belongs in publishing adapters.

## Not a Research Notebook

citations does not capture research notes, hypotheses, or investigation workflows. The `research` kingdom performs investigation; citations records the resulting links.

## Not an Archive

citations does not store, retrieve, or preserve documents. It holds pointers (IDs and locators) to objects in `library` and `archives`.

## Not a Search Engine

citations does not index, query, or rank content. It validates and graphs existing references. Search belongs in the `search` kingdom.

## Not a Documentation System

citations does not write, render, or publish documents. It provides traceability data that documentation and encyclopedia systems can consume.

## Not an AI Reasoning Engine

citations does not evaluate whether claims are true, synthesize evidence, or generate conclusions. It preserves the evidence chain so humans and future systems can judge.

## Not a UI

citations is a headless TypeScript library. Visualization and interaction belong in `workbench` or kingdom-specific frontends.

## Not a Server

citations has no HTTP API, database, or network layer. It operates locally on in-memory data structures. Persistence is the caller's responsibility.

## Not a Schema Authority

citations consumes types from `contracts` and IDs from `identity`. It does not define knowledge object schemas.

## Summary

| Capability | Responsible Kingdom |
|-----------|-------------------|
| Research | `research` |
| Article writing | `encyclopedia` |
| Document storage | `library`, `archives` |
| Term definitions | `glossary` |
| Citation formatting | `publishing` (future) |
| Graph visualization | `knowledge-graph`, `workbench` |
| Search | `search` |
| **Traceability** | **`citations`** |
