# Feature modules

Each product area is a bounded feature module. Route files never hold domain logic; they compose a feature component. When a concern is introduced, it is owned locally by the feature in one of `components`, `actions`, `hooks`, `schemas`, `types`, or `utils`. Cross-feature reuse is promoted only after a second legitimate consumer exists.

| Module                             | Responsibility                                                  |
| ---------------------------------- | --------------------------------------------------------------- |
| dashboard                          | Private orientation and identity health overview                |
| auth                               | Single-owner authentication interface and validation            |
| identity                           | Shared presentation foundation for owner-bound identity modules |
| profile                            | Owner's canonical identity narrative                            |
| academic, transcript, certificates | Educational evidence and credential records                     |
| research, projects, professional   | Research and professional proof of work                         |
| skills, achievements, career       | Capability and career evidence                                  |
| resume, portfolio                  | Curated presentations derived from identity evidence            |
| vault                              | Sensitive record storage and protection                         |
| share                              | Permissioned evidence distribution and revocation               |
| analytics                          | Authorized link usage observability                             |
| settings                           | Security and workspace preferences                              |
| access                             | Recipient-facing, token-scoped shared evidence portal           |
