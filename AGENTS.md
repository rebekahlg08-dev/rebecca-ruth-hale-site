# Rebecca Ruth Hale website — contributor contract

Read this file before planning or editing. This project is not a blank site. Preserve the approved work and never redesign or overwrite unrelated files.

## Rebecca's normal content workflow
1. Read this file, `README.md`, `docs/CONTENT_WORKFLOW.md`, `docs/COMPLIANCE.md`, and the relevant existing funnel/article. Fetch current `main` and check existing routes before making changes.
2. Create a dedicated branch named `content/<short-topic>` from current main. Add or edit only the individual JSON file(s) in `content/articles/`. Copy `docs/article-template.json` to a new descriptive slug. Start `status: draft`; do not set `published` or a review identity on someone else's behalf. Use accurate, verified source URLs and a genuine consumer question.
3. Do not touch `content/bio.md`, `content/bio.sha256`, `content/profile.json`, `content/home.json`, `content/funnels/`, `config/`, `scripts/`, `styles/`, `public/`, `.github/`, this file, or existing unrelated articles. A request to change these files must be escalated to the maintainer as a separately scoped `maintainer/` branch and PR.
4. Test with `npm test` and `npm run preview:build`; check the diff against main. Open a PR with summary, sources, explicit file list, and tests. If a validation tool is unavailable, say so. Do not claim that it passed.
5. Do not merge, deploy, disable CI, bypass branch rules, change approval flags, add secrets or change provider settings. Designated reviewers decide whether content may be published. Approval of a draft is not approval to replace the website.

## Brand and editorial guardrails
- Brand promise: A home for the life you're building.
- Rebecca Hale, Real Estate Sales Agent, JBGoodwin (registered brokerage display name must be verified before launch). No REALTOR designation without confirmation. Five years of prior new-home sales experience at View Homes and Centex; no invented track record or current affiliations.
- First-time buyers and new construction are the signature routes; relocation, rental planning and sellers are secondary. North Central San Antonio is a geographic focus, not an exclusionary service boundary.
- Keep personal narrative client-centered; locked biography remains verbatim. Do not expand family, faith or medical details without Rebecca's approval. No AI-generated property or portrait images. No copied builder or MLS imagery without rights.
- No guaranteed pricing, approval, incentives, outcomes, free services, standardized compensation, protected-class preferences, steering, or false endorsements. Verify current legal/market claims against primary sources. Prefer evergreen, specific helpful answers over keyword stuffing, thin doorway pages or duplicate location content.
- Content fields are plain text, not HTML or executable code. No client data, access tokens, credentials, form endpoints or tracking scripts in content files.

## Maintainer-only changes
Design, shared layouts, build scripts, compliance config, core funnels, brand tokens, asset paths, release flags and deployment settings require separate approval. Treat automated text lint as assistance, not legal review. The reviewer must never approve their own unverified work or fake evidence. Human review and repository rules are essential.
