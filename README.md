# Ores Tech · Reader

<!-- ores-trial-16 -->
### Hosted trial · Ores Tech Agent Suite

[Request a trial key](mailto:nwaohiriemekaa@gmail.com?subject=Agent%20Suite%20trial) · [Tool schemas](https://ores-suite-e33d6406c8fc.agentfleethub.workers.dev/catalog) · [Ores Tech](https://orestech.net)

Connect over Streamable HTTP at `https://ores-suite-e33d6406c8fc.agentfleethub.workers.dev/mcp`. Set the Authorization header to Bearer followed by a space and your private trial key. List tools, then try Reader with `{"html":"<h1>Hello</h1>"}`. Use public sample data only. Keep keys out of Git and issues.

Each approved account gets 25 attempts per UTC day across ten tools, up to 5 per rolling minute. Daily sublimits are 3 Tender, 5 Parse and 5 LiquiScope. Billing is off. This offer applies to the suite only.
<!-- /ores-trial-16 -->

<!-- ores-discovery-v1 -->
Ores Tech · Convert HTML into Markdown with links for research agents

**Access** · Node.js module · [Agent instructions](SKILL.md) · [Ores Tech service catalog](https://github.com/CNWAOHIRI/ores-agent-pilot/blob/main/catalog.json)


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
