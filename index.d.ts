import type { AstroIntegration } from "astro";

export interface LomenOptions {
  /** The `data-site-id` value from your Lomen snippet. */
  siteId: string;
}

/** Adds the Lomen Analytics script to every page in production builds. */
export default function lomen(options: LomenOptions): AstroIntegration;
