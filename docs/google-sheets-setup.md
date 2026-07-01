# Google Sheets + Apps Script Setup

## 1. Create the Google Sheet
Create a new Google Sheet for the questionnaire responses.

Recommended sheet tab name:

```text
Brand Nouns Responses
```

The Apps Script can create the tab and headers automatically if it does not exist.

## 2. Add Apps Script
In Google Sheets:

```text
Extensions → Apps Script
```

Paste the code from:

```text
appscript/Code.gs
```

## 3. Deploy as Web App
In Apps Script:

```text
Deploy → New deployment → Web app
```

Use these settings:

```text
Execute as: Me
Who has access: Anyone
```

Copy the Web App URL.

## 4. Update Frontend Config
Open:

```text
js/config.js
```

Replace:

```js
API_URL: "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE"
```

with your Apps Script Web App URL.

## 5. Admin Page
Open:

```text
admin.html
```

Enter admin key:

```text
designlab-admin
```

Change the key in both:

```text
js/config.js
appscript/Code.gs
```

## 6. Test
Public API test:

```text
YOUR_WEB_APP_URL
```

Admin list test:

```text
YOUR_WEB_APP_URL?action=list&key=designlab-admin
```
