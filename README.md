# Ores Tech · Reader

Convert HTML to Markdown and extract links. Use read from reader/live.mjs for public HTTPS pages.

## Local tests

Use Node.js 24 and npm.

```sh
npm ci
npm test
```

Run this example from the repository root in an ES module.

```js
import {reader} from './reader/index.mjs'
console.log(await reader({
  "html": "<nav>skip me</nav><main><h1>Audit</h1><p>Deadline 12 January</p><a href=\"/bid\">Open</a></main>",
  "source": "https://example.com"
}))
```

---
Built by **Ores Tech** · Agent Services
