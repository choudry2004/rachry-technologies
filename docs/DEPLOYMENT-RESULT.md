# Production deployment result — 31 October 2026

Deployed commit: 9cb54c3dfd547326294bb99a21276d52d29d990d, on main.

Live site: https://rachrytechnolgies.in/
Production deployment: https://rachry-technologies-bprp74z4s-choudry-r.vercel.app
GitHub production deployment record: 7458857965, status success.

Existing Git credential-manager access was sufficient; no reconnect, token sharing or new Vercel project was needed. The preview branch seo-content-modernization built successfully before main was updated. Source organization/content/SEO changes and compatible dependency patches are committed and pushed. Previous production commit: 17bee054e0df92924408895d0a94ce5dcaf69346 (rollback reference).

## Verified after deployment

- All 11 public routes return HTTP 200 with prerendered H1 content and their correct canonicals.
- Contact email is present in live HTML source.
- Complete sitemap contains all 11 public routes including internship and legal pages.
- Unknown URL returns HTTP 404.
- /about/ and /about.html return HTTP 308 to /about.
- Contact and internship return HTTP 200 with content when requested using an OAI-SearchBot user-agent. This does not test actual crawler IP access or establish indexing.
- Internship copy and description state applications are open, based on owner confirmation.
- Original hero video/design preserved.
- Local lint, five form/provider tests, prerender build and SEO/local HTTP checks pass.
- npm audit fix --ignore-scripts applied compatible updates; npm reported zero vulnerabilities afterward. One Windows cleanup warning concerned a locked old native module; the subsequent build passed.

## Remaining owner/admin steps

1. www.rachrytechnolgies.in failed certificate verification (curl schannel SEC_E_WRONG_PRINCIPAL). Apex HTTPS works. In the existing Vercel project's Settings > Domains inspect/add the www alias, configure redirect to apex and follow the exact DNS values Vercel provides. Do not change unrelated DNS records. Recheck HTTPS after provisioning; a code redirect cannot fix a certificate failure that occurs before HTTP.
2. Google Search Console and Bing Webmaster ownership/login have not been completed here. Follow PUBLISH-AND-DISCOVERY.md after certificate/domain review. The assistant has not been given those authenticated account surfaces.
3. The available web-search fetch tool still could not retrieve the contact/internship URLs, despite successful independent external HTTP checks. Do not claim ChatGPT discovery or indexing is already working. Actual OpenAI crawler/CDN logs, Google/Bing indexing and search visibility still need monitoring.
4. Browser rendering/hydration/mobile interactions and real form receipt need owner/browser QA; no live application or enquiry was sent.

The live audit JSON has been refreshed locally with successful post-deployment checks. This result note and refreshed report are local documentation changes; no additional production deployment was triggered just to publish the reports.
