/* The news index and article pages. **Record-driven renderers**: they name
 * no story. `news-types.ts` is the contract a consuming app writes its
 * articles against — an article body is typed blocks, never HTML, so the
 * same record can come from a content file or a future editor. The records
 * are that app's content — see `apps/web/src/content/news-data.ts`. */
export * from "./news-page"
export * from "./news-article-page"
export * from "./news-types"
