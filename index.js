// @ts-check
const SRC = "https://lomenanalytics.com/api/public/track.js";

/**
 * Adds the Lomen Analytics script to every page of an Astro or Starlight site.
 * It runs in production builds only, so `astro dev` is never counted.
 *
 * @param {{ siteId: string }} options The `data-site-id` value from your Lomen snippet.
 * @returns {import("astro").AstroIntegration}
 */
export default function lomen(options) {
  const siteId = options?.siteId;
  if (typeof siteId !== "string" || !/^[\w-]+$/.test(siteId)) {
    throw new Error(
      '[astro-lomen] Set siteId to the data-site-id value from your Lomen snippet, for example lomen({ siteId: "your-site-id" }).',
    );
  }
  return {
    name: "astro-lomen",
    hooks: {
      "astro:config:setup": ({ command, injectScript }) => {
        if (command !== "build") return;
        injectScript(
          "head-inline",
          `(function(d){if(d.querySelector('script[src="${SRC}"]'))return;var s=d.createElement("script");s.async=true;s.setAttribute("data-site-id","${siteId}");s.src="${SRC}";d.head.appendChild(s)})(document)`,
        );
      },
    },
  };
}
