// Sinh index.html cho Vite (chạy tự động trước dev/build).
import { writeFileSync } from 'node:fs'

const html = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Gia Bảo ♡ @_embow.10</title>
    <meta name="description" content="welcome to my digital diary ⋆˙⟡♡" />
    <meta property="og:title" content="Gia Bảo ♡ @_embow.10" />
    <meta property="og:description" content="welcome to my digital diary ⋆˙⟡♡" />
    <meta property="og:image" content="/avatar.jpg" />
    <link rel="icon" href="/avatar.jpg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"><\/script>
  </body>
</html>
`

writeFileSync(new URL('../index.html', import.meta.url), html)
console.log('index.html generated')
