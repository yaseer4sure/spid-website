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

## Youth Climate Skills Needs Assessment Report 2026

The Insight at /insights/youth-climate-skills-needs-assessment-2026 stays indexable under its CMS SEO settings. Its primary Resource is a research summary poster. The full report is the HTML edition at /read relative to the landing page. The landing page and reader use the same approved public PDF identity. Changing that asset disables the reader pending review. Making the Resource private removes its download from the website but cannot revoke copies already downloaded or public CDN URLs.

The source in apps/web/src/content/research/youth-climate-skills.html is the unedited, self-contained A4 document. It has no scripts or external dependencies. The server adds page-reader.css and page-reader.js only to the sandboxed response. The controls support the contents list, page jumps, fit width, magnification and opening charts and tables by touch, Enter or Space. Escape closes an enlarged view. At high zoom, pan within the frame or enlarged figure. Print retains the original page layout. The frame has an opaque origin and the document restricts scripts to the hash of the bundled controls. The direct response and wrapper are noindex. The sitemap lists only the landing page.

For ordinary editorial updates, use Studio to edit the existing Insight, approved cover, body, SEO fields and featured status. Select a public native PDF through Primary Resource. Keep this publication's summary separate from the full HTML report. Publish and refresh the landing page. No webhook is required. No new Studio document or data migration is needed.

For another HTML edition today, review the original offline, check asset permissions and links, place it outside public, pair its slug with the approved PDF identity in editions.ts and add an explicit bundled file path in the route. Review the format-specific controls and test desktop and phone layouts before approval. Use the live CMS Playwright flag documented above.

### Proposed future Studio workflow (not implemented)

Use an isolated, cookieless reporting origin and an authenticated ingestion service. Quarantine uploads, reject executable content and external references, validate a fixed supported document format and require editorial approval. Store an immutable reviewed version and digest. Let Studio reference only approved edition IDs, never arbitrary HTML or URLs. Resolve the ID against a server-controlled manifest and recheck publication and Resource visibility on each request. Serve only audited viewer scripts with a restrictive CSP, iframe sandbox and noindex headers. Remove access on withdrawal. Unsupported formats or new scripts still require code review.
