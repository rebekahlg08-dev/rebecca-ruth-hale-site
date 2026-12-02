# How Rebecca can update the site with ChatGPT

Connect GitHub to her ChatGPT account and grant access only to this repository. The owner must configure branch protections/rulesets, require a pull request and one independent approval, dismiss stale approvals, require `Site checks / validate`, restrict direct pushes and disallow force-pushes/deletions/bypass where supported. The provided CI checks article-only branches; it does not create these GitHub protections. `.github/CODEOWNERS` proposes the connected account `@agentsaunders-hub` as maintainer. Verify the account has write access, change it to the actual designated reviewer if needed, and require Code Owner review. For maintainer-authored PRs, arrange another authorized reviewer or broker review rather than self-approval. The owner should control merge/deployment access. GitHub repository-level write access alone is not path-level security.

## Copy/paste starter prompt

> Work on my Rebecca Hale website repository. First read AGENTS.md, README.md, docs/CONTENT_WORKFLOW.md and docs/COMPLIANCE.md from current main. I want an educational article about [topic] for [audience]. Search reliable primary sources for factual claims, compare existing content to avoid duplication, and draft one JSON article using docs/article-template.json. Use a content/ branch, make changes only under content/articles/, leave the article in draft, run the tests if available, and open a PR listing exactly what changed and citing sources. Do not edit my biography, brand, site templates, core funnels, compliance settings or deployment. Do not merge. Ask me to approve the actual copy.

## Example

A guide answering “What should I ask about a builder's incentives?” lives at `content/articles/builder-incentive-questions.json`. Set `slug` to `builder-incentive-questions`, use `intent: new-construction`, and link to `new-construction` and `builder-comparison`. The route after review is `/guides/builder-incentive-questions/`. The guide index and sitemap update automatically for approved published content. Draft JSON is never copied to the public site or indexed.

## Review and publish

The designated reviewer checks the PR's exact changed paths and source claims, branding, fair housing, privacy, copyright and broker requirements. Once approved, a reviewer (not the author impersonating one) sets `status: published`, `reviewedBy` and `reviewDate` on the article, reruns tests, checks the private preview, obtains any required broker sign-off, and merges. Protect the main branch and Cloudflare deployment permissions independently of ChatGPT. When publishing on an already-live site, confirm delivery and public disclosures are still valid; suspend deployment if outdated.

Do not use ChatGPT to upload private leads or bulk replace repository content. To request changes to a landing page, headshot, navigation, branding, lead system or regulatory disclosure, ask the maintainer to create a distinct PR. For urgent compliance corrections, prioritize a maintainer PR and broker review over marketing.
