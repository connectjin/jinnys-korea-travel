# Jinny's Korea Travel

An English-language Korea travel site for **Jinny (김연진)** — a Korean local writing about where Koreans actually
go: neighborhoods, food and cultural trends beyond the tourist checklist, organized province by province.
Built as a static site so it can live on GitHub Pages for free, with no build step, no CMS and nothing to
maintain but the HTML.

Live URL (after Pages is enabled): **https://connectjin.github.io/jinnys-korea-travel/**

---

## 1. What's in here

```
jinnys-korea-travel/
├── index.html                     # home: hero, region filters, story grid, region index, about strip
├── about.html                     # About Jinny
├── 404.html                       # GitHub Pages custom 404
├── posts/
│   ├── gyeongju-hwangridan-gil-souvenir-guide.html
│   ├── gyeongju-hwangridan-gil-street-food-guide.html
│   └── seongsu-lp-cafe-wanita.html
├── assets/
│   ├── css/style.css              # all styling (mobile-first, responsive)
│   ├── js/main.js                 # filters, mobile menu, reading progress
│   ├── favicon.svg
│   └── images/
│       ├── gyeongju/…             # post photos, SEO-named
│       ├── seoul/…
│       └── jinny-gyeongju-daereungwon.jpg
├── robots.txt                     # + sitemap reference
├── sitemap.xml                    # 5 URLs incl. image sitemap
├── ads.txt                        # AdSense authorised-seller template
└── qa/                            # browser QA screenshots (desktop + mobile)
```

No frameworks, no dependencies, no build. Open `index.html` and it works. All internal links are
**relative**, so the same files work at `…/jinnys-korea-travel/` and at a custom domain root without
changing a single href.
---

## 2. Publishing

The repo does not exist yet on GitHub. Once an empty repository `jinnys-korea-travel` exists under
`@connectjin`, publishing is:

```bash
cd jinnys-korea-travel
git init -b main
git add -A
git commit -m "Jinny's Korea Travel: initial site (3 posts + SEO/AdSense/affiliate scaffolding)"
git remote add origin https://github.com/connectjin/jinnys-korea-travel.git
git push -u origin main

# turn on GitHub Pages (legacy build = serve files as they are)
gh api repos/connectjin/jinnys-korea-travel/pages -X POST \
  -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/'
```

Pages builds in 1–2 minutes, then the site is at
`https://connectjin.github.io/jinnys-korea-travel/`.

**Custom domain later (recommended, see §6):** add a `CNAME` file with the domain, point a CNAME DNS
record at `connectjin.github.io`, and tick "Enforce HTTPS" in Settings → Pages.

---

## 3. Affiliate links — where to put your IDs

Every recommendation card is the same component with a `data-affiliate` tag, so you can find them all
with a search and swap one URL each:

```html
<aside class="affiliate" data-affiliate="klook">
  <div class="affiliate-top"><span class="sponsor-dot"></span> Getting to Gyeongju</div>
  <div class="affiliate-body">
    <div><h3>…</h3><p>…</p></div>
    <a class="btn" href="https://www.klook.com/" rel="sponsored nofollow noopener" target="_blank">See tours <span class="arrow">→</span></a>
  </div>
  <p class="affiliate-priv">Affiliate link. Same price for you.</p>
</aside>
```

| attribute | place on card | currently | slots |
|---|---|---|---|
| `data-affiliate="klook"` | Gyeongju souvenir guide (mid) | klook.com home | 1 |
| `data-affiliate="klook"` | Street food guide (mid) | klook.com home | 2 |
| `data-affiliate="klook"` | Seongsu guide (end) | klook.com home | 3 |
| `data-affiliate="agoda"` | Gyeongju souvenir guide (end) | agoda.com home | 4 |
| `data-affiliate="agoda"` | Seongsu guide (mid) | agoda.com home | 5 |
| `data-affiliate="esim"` | Street food guide (end) | airalo.com home | 6 |

Replace each `href` with the deep link your partner dashboard gives you (Klook / GetYourGuide via
Impact, Agoda via Partner Hub, Trip.com via its affiliate programme, Airalo/Ubigi via their partner
portals). Keep `rel="sponsored nofollow noopener"` and `target="_blank"` on all of them — that is what
keeps the site compliant with Google's link-spam policy.

The footer of every page already carries the affiliate disclosure; if you add a card to a new page,
keep that footer.

---

## 4. Google AdSense — activation checklist

1. **Apply** at adsense.google.com with the live GitHub Pages URL.
2. **Add the loader script.** In the `<head>` of every page there is a commented block:

   ```html
   <!-- ADSENSE: paste your ca-pub script in the <head> once approved -->
   ```

   Replace it with the real snippet (`<script async src="…adsbygoogle.js?client=ca-pub-XXXX" …>`).
   The full snippet is already written, commented, inside `index.html` — copy that line into the other
   pages' heads.
3. **Ad slots** are already placed in every article: `<div class="ad-slot" …><span>Advertisement</span></div>`
   (two per post — one mid-article, one at the end). To go live, replace the inner `<span>` with:

   ```html
   <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-XXXX"
        data-ad-slot="0000000000" data-ad-format="auto" data-full-width-responsive="true"></ins>
   <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
   ```

   Until then the slots render as an intentional-looking "Advertisement" divider, so the layout is
   already the final layout.
4. **ads.txt** — fill in your publisher ID in `ads.txt` (template at the top of the file).

> ⚠️ **GitHub Pages project-site limit:** `robots.txt` and `ads.txt` are only honoured at the *domain
> root* (`https://connectjin.github.io/ads.txt`). A project site can't own that root, so both files sit
> in the repo ready for the day the blog moves to its own domain. AdSense verification works without
> ads.txt, but the ads.txt line is what pins your account as an authorised seller.

---

## 5. Adding the next post

1. Copy any file in `posts/` and rename it with a keyword slug
   (`busan-haeundae-guide.html` — lowercase, hyphens, no dates).
2. Update, in the new file: `<title>`, `meta description`, `canonical`, the four `og:` tags,
   the three `twitter:` tags, `article:published_time`, and the JSON-LD block (`headline`,
   `description`, `image`, `datePublished`, `keywords`, `mainSection`).
3. Save 4–6 photos into `assets/images/<city>/` with descriptive kebab-case names
   (`busan-haeundae-beach-sunset.jpg`), `width`/`height` attributes filled in, `loading="lazy"`
   on everything except the cover.
4. Add the card to `index.html` (`.card`, with `data-post-category` = `seoul` / `gyeongju` / `busan` /
   `tips`) and bump the filter counts.
5. Add the URL to `sitemap.xml` and to the "Stories" list in the footer of every page.
6. Update `post-nav` links on the neighbouring posts so the chain stays intact.

---

## 6. Custom domain (when you're ready)

1. Buy a domain (e.g. `jinnyskoreatravel.com`) and add it in Settings → Pages → Custom domain.
2. Create a `CNAME` file in the repo root containing just the domain.
3. DNS: `CNAME  www → connectjin.github.io`, plus the four GitHub A records for the apex.
4. Search-and-replace `https://connectjin.github.io/jinnys-korea-travel` → `https://your-domain` in
   all `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, the JSON-LD blocks and
   `sitemap.xml`. Relative internal links need no change.

---

## 7. QA — what was checked (2026-12-12)

Rendered with headless Chromium at 1440×900 and 390×844 (iPhone viewport), plus a run served from
`…/jinnys-korea-travel/` to mirror the GitHub Pages base path. Screenshots: `qa/`.

| check | result |
|---|---|
| All images load (natural size > 0) on every page, desktop + mobile | ✅ 5–7 per page, 0 broken |
| No horizontal overflow at 390 px | ✅ none |
| Console / JS errors | ✅ none |
| Relative links resolve under `/jinnys-korea-travel/` base path | ✅ 0 HTTP errors across 7 URLs |
| Region filter (All / Seoul / Gyeongju / Busan / Jeju) | ✅ counts per region, region-aware empty state |
| Mobile menu toggle | ✅ opens/closes |
| 404 page styling + links | ✅ loads under the project path |
| Fonts | Fraunces + DM Sans load from Google Fonts |

Fixed during QA: `padding` shorthands on `.wrap` elements were zeroing the 20 px mobile side padding
(`.masthead`, `.filterbar`, `.article-header`, `.about-hero` now use `padding-block`); article covers
cropped portraits to 16:10 (now 4:3 at 32 % focal point); the byline now uses a square face crop
(`assets/images/jinny-avatar.jpg`) instead of the full-body photo.

---

## 8. Content & photo notes

* All photos are Jinny's own, pulled from her Korean blog posts and stored locally — Naver blocks
  hotlinking, so nothing is ever loaded from `pstatic.net` at runtime.
* Posts are English rewrites of the Korean originals, not literal translations. Original posts:
  * 경주 황리단길 기념품 쇼핑 장소 모음 (2026-12-04)
  * 경주 황리단길 길거리간식 포장 맛집 총정리 (2026-12-04)
  * 성수 LP카페 와니타음악감상실 성수 후기 (2026-12-02)
* Prices are in KRW as paid in Oct–Dec 2026. Each guide says so; keep that habit, it is the site's
  main trust signal.
* Affiliate boxes never sit before the first honest opinion — that ordering is deliberate.
