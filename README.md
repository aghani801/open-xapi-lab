# OpenxAPI Lab

Build, validate and analyze xAPI statements without a live learning record store. Part of OpenLearning Tools, an early-stage local-first open-source collection.

[Launch on GitHub Pages](https://aghani801.github.io/open-xapi-lab/) (requires Pages deployment) · [Example statement](examples/sample-statement.json) · [Automated checks](https://github.com/aghani801/open-xapi-lab/actions)

![Workflow diagram](docs/workflow.svg)

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1` in the repository and open http://127.0.0.1:8000. Use a current browser. Click **Load sample**, then **Validate & add**. No API keys or installation.

## Functionality

- Build synthetic Agent/Activity statements with supported verbs, scores and completion.
- Import JSON statements and validate an explicitly limited subset of xAPI constraints. Reject duplicate statement IDs atomically.
- Explore count, unique learner identifiers, completion events, average scaled score and verb frequency. Review the event list and export JSON.
- Limits: no network LRS, authentication, xAPI conformance or full schema validation; no Groups, SubStatements or comprehensive timestamp and IRI checking. Maximum 1,000 statements and 5 million serialized characters. Use synthetic data only.

## Development

Node.js 22 or later: `npm test` and `npm run check`. The app has no runtime dependencies; data stays in browser memory. Export before refresh. Local security checks are heuristic, not a malware certification. See [SECURITY.md](SECURITY.md), [CONTRIBUTING.md](CONTRIBUTING.md), [ROADMAP.md](ROADMAP.md) and [LICENSE](LICENSE). MIT. No affiliation or certification claims.


## Interface preview

![Cropped preview of the locally tested application](docs/preview.webp)
