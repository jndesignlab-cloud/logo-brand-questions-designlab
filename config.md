# DesignLab Brand Nouns Questionnaire — Config

Version: v1.0.0
Project: Interactive Brand Nouns Questionnaire Form for Logo Projects
Client/Brand: DesignLab Creative Studios

## Purpose
This website collects logo project discovery answers using a Brand Nouns Questionnaire. It helps DesignLab understand the project, business identity, audience, tone, references, and preferred brand nouns before starting logo concepts.

## Files
- `index.html` — public questionnaire form
- `admin.html` — admin viewer for submitted responses
- `css/style.css` — shared styling
- `js/config.js` — API endpoint configuration
- `js/app.js` — form logic
- `js/admin.js` — admin dashboard logic
- `appscript/Code.gs` — Google Apps Script backend
- `docs/google-sheets-setup.md` — setup guide

## Google Sheets Connection
The frontend connects to Google Sheets through a Google Apps Script Web App URL.

Update this file:

```js
// js/config.js
const APP_CONFIG = {
  API_URL: "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE",
  ADMIN_KEY: "designlab-admin"
};
```

## Admin Access
Admin page:

```text
admin.html
```

Default admin key:

```text
designlab-admin
```

Change it in both:
- `js/config.js`
- `appscript/Code.gs`

## Auto Summary
Yes, auto summary is possible.

This version generates a frontend auto-summary from submitted answers. It summarizes:
- business type
- audience
- logo style direction
- brand nouns
- color direction
- recommended visual tone

The summary is rule-based, not AI API-based, so it works for free.

## Deployment
You can deploy this as a static site using:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

## Versioning
Current release:

```text
v1.0.0 — Initial functional release
```

Recommended next versions:

```text
v1.1.0 — Add admin filtering/export
v1.2.0 — Add password modal and print view
v1.3.0 — Add AI-generated creative brief via API
```
