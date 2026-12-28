# Launch checklist

What remains between the repository and a live site at pivotrule.com, in order.
Every step that touches GitHub, Railway, Formspree or DNS is David's to perform
(HR-010, human-clicks). Record each result here or in the readme's table of
checked facts, with its date (HR-016, checked-fact-dated).

The order matters. It is the resolution recorded in D-034: the site is verified
on Railway's generated address first, and the custom domain is attached last.

**Treat Railway's generated address as public.** It is not advertised and
nothing links to it, but anyone who has it can read the site.

## Already done

| Step | Result |
|---|---|
| Editorial approval of the homepage, About and all five project pages | 2026-12-27 (D-032) |
| Strict publishing build passes locally | 2026-12-27, analyzer reports nothing, 9 pages |
| Every page loads under the real Content-Security-Policy with no violations | 2026-12-27, built site served locally with the headers from `public/_headers`, headless Edge |
| Contact form behaviour: validation, success, server error, network failure, honeypot | 2026-12-27, same setup, requests to Formspree intercepted so nothing was sent |
| Formspree form `mwlbadbk` exists and accepts cross-origin requests from `https://pivotrule.com` | 2026-12-27, GET and OPTIONS only, no submission |
| First push of `main` | 2026-12-27, by David |
| First CI run on `main` | 2026-12-27, run 52152387056, success |
| Launch commits pushed to `main`; CI passes | 2026-12-28, run 52211905755 |
| `deploy` branch created; CI passes with the strict publishing build | 2026-12-28, run 52212181513 |
| Formspree project restriction and form confirmed | 2026-12-28, by David |
| GitHub secret scanning and push protection enabled | 2026-12-28, by David |
| Railway service created and custom domains attached; DNS changed | 2026-12-28, by David |

## Results at launch, 2026-12-28

Checked with read-only requests against `pivot-rule-production.up.railway.app`
and against the custom domain.

| Check | Result |
|---|---|
| All eight pages load with final text, no provisional marker, no Writing link | Pass |
| Security headers | Pass: Content-Security-Policy, Referrer-Policy, X-Frame-Options and X-Content-Type-Options all present, matching `public/_headers` |
| Trailing slash | `/about` returns 200 with the same page as `/about/`, no redirect. Acceptable; canonical links name the slashed address |
| 404 page | Pass: 404 status with the site's "Page not found" page |
| Development-only pages, `/writing/`, `/rss.xml`, `/_headers` | All 404, as intended |
| `http://` | Redirects to `https://` |
| HTTPS on `pivotrule.com` and `www.pivotrule.com` | Pass: both serve the site with valid certificates |
| Email forwarding records | Pass: five MX records and the SPF record unchanged |
| Contact form markup on the deployed About page | Pass: posts to form `mwlbadbk`; not submitted |

**Departure from the planned order.** The custom domain was attached before the
checks in section 4 were run on the generated address. Every check passed when
run, so nothing false was published, but D-034's order was not followed.

**Settled after launch, 2026-12-28:**

| Check | Result |
|---|---|
| Contact form delivers | Pass: David sent a real message from the live site and it arrived |
| `main` does not publish | Pass, observed from outside: after `main` was pushed to `10635d4` and CI passed (run 52234507932), the live site was unchanged for the minutes it was watched, on a request the edge had not cached. `deploy` was still at the previous commit |
| `deploy` does publish | Pass: after `git push origin main:deploy`, CI passed with the strict build (run 52234962940) and the new release was live about a minute later |
| A release replaces the cached pages | Pass: the new pages appeared without any cache purge |

**Still open:**

| Check | Why it is open |
|---|---|
| `www.pivotrule.com` redirects to `pivotrule.com` | It does not: `www` serves the site with a 200, on cached and uncached addresses alike, and still did after a fresh release on 2026-12-28. A new deployment is therefore not what the Edge Rule needs; the rule in section 5, step 4 is missing or does not match (D-007). Both addresses work and canonical links name the bare domain, so this is a loose end, not an outage |
| No running container | Visible only in the Railway dashboard |
| Contact form without JavaScript | Not reported yet |
| Link preview shows the mark image | Needs a preview checker or a draft post |
| Independent review of the deployed site | ChatGPT and David |

## 1. Formspree

1. In the Pivot Rule **project** settings, confirm the domain restriction is
   `pivotrule.com`, without `www` and without a protocol. The restriction
   belongs to the project, not to the form (D-033).
2. Confirm that form `mwlbadbk` is the form inside that project, and that it
   delivers to the intended address. The repository can show that the form
   exists; it cannot show which project it is in.
3. Compare the form's spam and reCAPTCHA settings with those of the personal
   site's form, whose in-page submission is known to work, and match them.

Do not test the form before step 5. A message sent from any address other
than pivotrule.com is treated as spam by the domain restriction.

## 2. GitHub

1. Push the launch commits and confirm CI passes:

   ```
   git push origin main
   ```

2. Create the publishing branch and confirm CI passes on it. On `deploy`, CI
   runs the strict publishing build. Nothing is deployed, because Railway is
   not connected yet.

   ```
   git push origin main:deploy
   ```

3. In the repository's Settings, under Advanced Security (the label varies by
   account), enable secret scanning and push protection.

## 3. Railway

1. Create a new **Website** service from the `coranglais/pivot-rule`
   repository. Grant the Railway GitHub App access to that repository if asked.
2. In the service settings:

   | Setting | Value |
   |---|---|
   | Source branch | `deploy` |
   | Website type | **Static site**, not Detected, so nothing can turn it into a billed server |
   | Output directory | `dist` |
   | Wait for CI | On |

3. In Project Settings, Environments: leave PR environments disabled.
4. Let the first build finish, then confirm in the dashboard that the service
   shows no running container.

If connecting the repository starts a build of `main` before the branch is
changed, let it be. `main` passes the strict build and holds only approved
content (D-006).

If the build fails with "Railpack could not determine how to build the app", or
fails in the analyzer step because development dependencies were not installed,
stop and report the build log. Both have a fix that belongs in the repository,
not in the dashboard (HR-018, env-findings-in-repo).

## 4. Verify on the generated address

Replace `GENERATED` with the address Railway shows. All of these must hold
before step 5.

| Check | How | Expect |
|---|---|---|
| Pages load | Open `/`, `/projects/`, each project page, `/about/` | Final text, no "Provisional" banner, no Writing link |
| Security headers applied | `curl -sI https://GENERATED/ \| grep -i -E "content-security\|referrer-policy\|x-frame"` | All three present, as in `public/_headers` |
| No policy violations | Browser developer console on `/` and `/about/` | No Content-Security-Policy errors; fonts and styles load |
| Trailing slash | `curl -s -o /dev/null -w "%{http_code}\n" https://GENERATED/about` | Record what it returns. A redirect to `/about/` or a 200 is fine; a 404 is a defect to fix before launch |
| 404 page | `curl -s -o /dev/null -w "%{http_code}\n" https://GENERATED/no-such-page/` | 404, with the site's own "Page not found" page |
| Static only | Railway dashboard | No container, no usage charge |
| `main` does not publish | Push any commit to `main`, watch the Railway Deployments tab | No new deployment |
| `deploy` does publish | `git push origin main:deploy` after that commit | CI runs, then one deployment |
| Theme control | Footer button | Cycles Auto, Light, Dark and persists across pages |

The statements on the Pivot Rule project page that depend on deployment, and
the check that confirms each:

| Statement on the page | Confirmed by |
|---|---|
| Status: "Live at pivotrule.com" | Step 5 |
| "pushing `main` publishes nothing" | "`main` does not publish" above |
| "published only from a separate branch" | "`deploy` does publish" above |
| "Continuous integration runs on both branches, with stricter publication checks on deploy" | CI results in step 2 |
| Repository and Decision log links | Both resolve once `main` is pushed (done) |
| "A little JavaScript runs in your browser, for the light and dark control and the contact form" | Theme control above; form in step 5 |

If any statement turns out to be false, fix the configuration or, with David's
approval, the text, before step 5.

## 5. Custom domain and DNS

1. In the Railway service, Settings, Public Networking: add `pivotrule.com` and
   `www.pivotrule.com` as custom domains. Railway shows a target and a
   verification value for each. Use the values Railway shows; they are not
   written here because they do not exist until this step.
2. At Namecheap, Advanced DNS for pivotrule.com:

   | Host | Type | Value | Note |
   |---|---|---|---|
   | `@` | **ALIAS** | the target Railway shows for `pivotrule.com` | Replaces the existing parking A record. Must be ALIAS, not CNAME: a CNAME on `@` hides the MX records and stops email |
   | `_railway-verify` | TXT | the value Railway shows for `pivotrule.com` | |
   | `www` | CNAME | the target Railway shows for `www.pivotrule.com` | Replaces the existing CNAME to the Namecheap parking page |
   | `_railway-verify.www` | TXT | the value Railway shows for `www.pivotrule.com` | |

   **Keep** the five MX records (`eforward1` to `eforward5.registrar-servers.com`)
   and the SPF TXT record. Leave Mail Settings on Email Forwarding; switching it
   to Custom MX ends the forwarding.
3. Wait for Railway to show both domains as verified with certificates issued.
4. In the Railway service, Settings, Edge, Edge Rules: add a rule that matches
   host `www.pivotrule.com` and redirects to `https://pivotrule.com`, preserving
   path and query (D-007).

## 6. Verify the live site

| Check | How | Expect |
|---|---|---|
| HTTPS on the bare domain | `curl -sI https://pivotrule.com/` | 200 |
| `www` redirects | `curl -sI https://www.pivotrule.com/about/` | Redirect to `https://pivotrule.com/about/` |
| Email forwarding intact | `nslookup -type=MX pivotrule.com` | The same five MX records as before |
| Contact form delivers | Send one real message from `https://pivotrule.com/about/` | "Thank you." on the page; the message arrives; Reply goes to the sender |
| Contact form without JavaScript | Disable JavaScript, send one message | Formspree's own confirmation page; the message arrives |
| Link preview | Paste `https://pivotrule.com/` into a LinkedIn draft or a preview checker | Title, description and the mark image |
| Sitemap and robots | `https://pivotrule.com/sitemap-index.xml`, `/robots.txt` | Both load; the sitemap lists the eight pages |

## 7. After launch

- Record the results above in the readme's table of checked facts, with dates,
  and update the readme's status line.
- ChatGPT and David review the deployed site independently, as the product
  brief's acceptance criteria require.
- Prepare Pivot Rule's own dossier, as the brief asks.

Deferred until after launch (D-031, D-035): project imagery, the MGP overview
PDF, the first article, mathematical typesetting, syntax highlighting and the
local draft desk.
