# Embed Script

The embed script enables you to embed the latest DSR NextJS app into your web app.

To achieve this, simply add these 2 script tags into your HTML:

```javascript
<script>localStorage.setItem("DSR_API_URL", "http://localhost:8000");</script>
<script src="https://your-dsr-domain.com/embed.js"></script>
```

Here's a minmalistic HTML example (P.S. You can also save this as an index.html file and open it with your Web Browser)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Deep Scout Researcher Embed Demo</title>
</head>
<body style="margin: 0; padding: 0;">
    <!-- Deep Scout Researcher Embed -->
    <script>localStorage.setItem("DSR_API_URL", "http://localhost:8000");</script>
    <script src="https://your-dsr-domain.com/embed.js"></script>
</body>
</html>
```

This example relies on setting a custom localstorage value for `DSR_API_URL`. To point your embedded frontend at a custom DSR API Server, feel free to edit `http://localhost:8000` to your custom DSR server address.