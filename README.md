# astro-lomen

Adds [Lomen Analytics](https://lomenanalytics.com/?utm_source=astro&utm_medium=referral&utm_campaign=launch-directories) to an Astro or Starlight site. We make Lomen, a hosted web analytics tool that sets no cookies.

## Install

```bash
npm install github:MrBananKaka123/astro-lomen
```

It isn't on npm yet, so the command installs it from this repository.

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import lomen from "astro-lomen";

export default defineConfig({
  integrations: [lomen({ siteId: "your-site-id" })],
});
```

`siteId` is the `data-site-id` value in the snippet you get when you add your site in Lomen.

## What it does

- Adds the Lomen script to the head of every page in `astro build`, Starlight pages included.
- Adds nothing in `astro dev`, so local work isn't counted.
- Page changes without a reload are counted automatically.

The script sets no cookies, stores nothing in the visitor's browser, and IP addresses are never stored.

If your site has a Content-Security-Policy, allow `https://lomenanalytics.com` in `script-src` and `connect-src`. The integration also adds one small inline script, which your policy has to allow.

## Without the package

It's one script tag, so you can also paste it into the `<head>` of your layout:

```html
<script async defer src="https://lomenanalytics.com/api/public/track.js" data-site-id="your-site-id"></script>
```

## Good to know

You need a Lomen account. Lomen is a hosted service and not open source; this package is MIT. It's free during the public beta, and paid plans will follow.
