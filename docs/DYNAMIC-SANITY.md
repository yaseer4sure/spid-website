# Publication and portrait operations

## Existing content

The published AYEDE Insight already links to the public PDF and programme and has 21 body blocks and an approved cover. No reseed, migration or dashboard change is needed. The old route rendered a fixed article, the list and programme features were static and the query omitted the cover and Resource. Refreshing a cache could not supply those fields.

## Studio

1. In Evidence → Resources, upload the native PDF, confirm release approval, enable Public and publish. In Insights, select the Primary Resource and the correct Related programmes, supply a body, date, author and approved image with alternative text, then publish. Community stories also require consent. Removing Public or unpublishing removes the public download on the next request. Public asset URLs are not an access-control mechanism. Never upload confidential files to a public dataset.
2. Website → Homepage → Featured Insight sets the first card. Other featured Insights and then newest publications fill three slots, deduplicated by slug. The six type filters are independent of thematic navigation. Youth Perspectives has no direct content-type equivalent and remains editorially unassigned. Voices retains its separately approved static landing page and reader.
3. In People and Partners → Person, open the founder's existing record. After approval, replace Portrait, enter descriptive alternative text, set usage to approved or approved with credit and supply any required credit. Review Public, role, biographies and Display order. Preview and publish. An unapproved or absent CMS portrait shows initials. No photograph was replaced in this change.

## Delivery and verification

The Web runtime uses the published perspective and uncached reads against the Sanity API for publications, homepage, people and sitemap. Request memoization ends with the server render. A fresh request sees publishes, changes and removals without a webhook, new secret or rebuild. Already open tabs need a refresh. This increases API traffic. Keep the existing project, dataset, API version and Studio URL settings in Vercel and keep the preview read token server-only.

Use Node 22 and pnpm 11.9.0. Run pnpm sanity:typegen before type checking changed queries. For live Playwright coverage in PowerShell set $env:SPID_LIVE_CMS="1" and run pnpm test:e2e after pnpm build. Verify the policy brief, research filter, programme relationships, one Voices card, About and sitemap in preview. Test authenticated Presentation with the owner's session. Use a nonproduction dataset for publish, replacement, removal and restricted-file experiments.

## Reading editions

The owner-supplied AYEDE file lives outside public. Its embedded PDF matched the native asset byte for byte and was removed. The server substitutes the approved file URL into the former relative download. Both reader endpoints check the Insight and the exact file identity. Changing or withdrawing the Resource disables this edition until reviewed. The iframe and HTTP CSP sandbox omit same-origin, network connections and top navigation. The wrapper canonical points to the landing page and the edition response is noindex.

For future editions add a reviewed entry keyed by slug and PDF asset digest in editions.ts, map it to a fixed bundled file in the edition route and test both endpoints. Never accept a CMS-provided filesystem path, HTML or script. Review all outbound links and embedded files. Enforce sandbox and noindex on direct responses. Recheck PDF correspondence and mobile interaction before enabling an edition.

## Release and rollback

Review the feature branch and preview first. After owner approval merge the reviewed commit and verify the Web deployment on the official domain, including the reader response headers, download, About, sitemap, anonymous Draft Mode rejection and IICARE 404. No Studio schema deployment is required. For rollback use Vercel → Web project → Deployments → previous known-good production deployment → Instant Rollback, then revert the change through a reviewed PR. No data rollback or DNS change is needed.
