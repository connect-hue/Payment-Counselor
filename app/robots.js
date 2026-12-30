// The site is kept out of search results with noindex (see app/layout.jsx and
// next.config.js). Crawling stays allowed so search engines can read that
// noindex and drop pages they already have; disallowing here would stop them
// from ever seeing it.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}
