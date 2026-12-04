# News images from the live site

Pulled on 2026-12-04 from the 11 posts at
`https://www.gwglobalmentalhealth.com/post/<slug>` (the Wix blog, listed in
its `blog-posts-sitemap.xml`), before the domain moved to the new site. Every
file in `originals/` is the **original upload**, fetched from
`https://static.wixstatic.com/media/<id>` with no Wix transform, under its Wix
id. Nothing in this folder is served: it is the source of
`apps/web/public/news/`, and `src/content/news-data.ts` is the text.

Shipped files are JPEG, long edge at most 1600px, quality 70.

| Post | Wix id | Original | Shipped as | Note |
| ---- | ------ | -------- | ---------- | ---- |
| 5-key-takeaways… | `d5c560_6483172a…` | 1280×960 jpg | `cover.jpg` | illustration |
| a-heartfelt-thank-you… (NMHRN) | `3b4fa5_d127a786…` | 3000×1718 jpg | `cover.jpg` | photo; the post's first body image |
| a-heartfelt-thank-you… (NMHRN) | `d5c560_d014a67c…` | 1210×596 jpg | `session.jpg` | photo; the post's Wix header |
| a-heartfelt-thank-you… (NMHRN) | `d5c560_7a650045…` | 1587×2245 png | — | the series infographic; its figures are the page's `stats` block instead |
| beginning-a-postdoctoral-journey… | `d5c560_536eb741…` | 1792×1024 png | `cover.jpg` | illustration |
| competency-based-feedback… | `d5c560_1c3df254…` | 1792×1024 webp | `cover.jpg` | illustration |
| dr-brandon-kohrt-honored… | `d5c560_9bff3e82…` | 800×533 jpg | `cover.jpg` | photo, CUGH 2025 podium |
| dr-brandon-kohrt-honored… | `d5c560_e7a812f2…` | 1792×1024 webp | — | AI trophy illustration; its lettering garbles his name |
| dr-chynere-best-honored… | `d5c560_be14bc64…` | 2752×1536 jpg | `cover.jpg` | GW's Pillar Award artwork |
| dr-chynere-best-honored… | `d5c560_4c0cf26c…` | 800×800 jpg | `portrait.jpg` | headshot |
| from-community-to-global… | `d5c560_2c3b1e09…` | 5712×4284 jpeg | `cover.jpg` | photo |
| healing-after-disaster… | `d5c560_e361ab17…` | 4032×3024 png | `cover.jpg` | photo |
| healing-after-disaster… | `d5c560_01c9314d…` | 1536×1024 png | `interview.jpg` | illustration, the Wix header |
| how-passive-sensing… (StandStrong) | `d5c560_fe5c1b25…` | 1792×1024 webp | `cover.jpg` | illustration, the Wix header |
| how-passive-sensing… (StandStrong) | `d5c560_17017491…` | 1792×1024 webp | — | near-duplicate of the header |
| reshape-study-dissemination… | `d5c560_66134c26…` | 1429×723 jpg | `cover.jpg` | photo, group |
| reshape-study-dissemination… | `d5c560_82a29d6f…` | 1429×953 jpg | `presentation.jpg` | photo |
| reshape-study-dissemination… | `d5c560_a5d06b51…` | 1536×1024 png | — | illustration, the Wix header |
| staff-postspublications-closing… | `d5c560_39fcd7a9…` | 1600×600 jpg | `cover.jpg` | GW Research Magazine banner |

**Photographs lead.** Where a post had a real photo, it is the cover; the
AI-made header illustrations Wix used are kept only where a post has no photo.
