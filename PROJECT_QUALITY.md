# Project Quality Standard

This project follows `HANZ-SOFTWARE-WEB-QUALITY-2026-11-12.2` from November 12,
2026. The project keeps its own version, rights notice, release process, and approval
boundaries.

## Authoritative states

- Owner authoring source: the verified PC1 authoring folder recorded in the maintained
  project checkpoint.
- Frozen public baseline: the clean Git clone and exact commit recorded in that
  checkpoint.
- Isolated change branch: use a dedicated branch or worktree before modifying a frozen
  candidate.
- Production: GitHub and Netlify are separate delivery targets. A prepared package,
  commit, or successful local test does not prove deployment to either target.

## Required workflow

1. Read the root project status and continuation record before editing.
2. Verify the machine, local path, branch, commit, working changes, visible version,
   build or run commands, test commands, public state, and recovery point.
3. Preserve unrelated work and avoid unnecessary rewrites.
4. Review first-party source, dependencies, notices, assets, fonts, privacy boundaries,
   and browser-visible content.
5. Run applicable syntax, static, accessibility, responsive, interaction, negative,
   security, link, metadata, and deployment checks. Label every result Passed, Failed,
   Pending, or Not applicable with a reason.
6. Keep the exact-source learning materials outside the deployable repository:
   an annotated source copy, an original-file and original-line guide, source hashes,
   and exclusions. Regenerate them whenever the clean source changes.
7. Review the full diff and retain evidence before any publish action. Publishing,
   uploads, paid services, and live configuration changes still require the project’s
   existing authorization boundary.
8. After a deployment, record the live commit or package, Netlify deploy ID, response
   headers, real 404 behavior, console result, tested browser sizes, and rollback target.

## Web target

- Accessibility target: WCAG 2.2 AA. Report the checks actually performed; do not claim
  conformance without evidence.
- Security reference: applicable OWASP ASVS controls for this static site. Authentication,
  sessions, CSRF, CORS, database, payment, and server-side rate limiting are not
  applicable while those features do not exist.
- Lifecycle references: use NIST SSDF and build-traceability ideas such as source hashes,
  manifests, immutable commits, and recoverable release evidence. This is not a claim of
  formal certification or a SLSA level.
- SEO and hosting: maintain titles, descriptions, canonicals, crawl rules, sitemap,
  redirects when added, a real 404 response, HTTPS, response headers, and rollback.

## Production exclusion

Never deploy the annotated source, generated line guide, QA working files, scan output,
credentials, unrelated personal data, or private continuation records. Production input
must remain the clean tested static source.
