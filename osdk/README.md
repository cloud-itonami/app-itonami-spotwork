<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-spotwork — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-spotwork-v1`
- **Display Name**: Spotwork Governed Matching
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `spotworkGovernedMatchingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `spotworkGovernedMatchingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ShiftOffering` (PK: `entityId`) — A single gig shift posting that workers can apply to.
- `WorkerCohort` (PK: `entityId`) — A ranked group of workers eligible for a shift, scored deterministically.
- `TimeWindow` (PK: `entityId`) — A wall-clock time window associated with a shift offering.
- `RegulationArticle` (PK: `entityId`) — A catalogue entry from labour law, employment security law, or data protection law.
- `ComplianceVerdict` (PK: `entityId`) — An independent governor verdict of pass, hold, or block for a matching proposal.
- `ProposalRecord` (PK: `entityId`) — A single governed proposal row in the ledger, binding a shift to a cohort with a verdict.
