import test from 'node:test'
import assert from 'node:assert/strict'
import {reader} from './reader/index.mjs'
test("navigation and link",async()=>{
  assert.ok((r=>!r.markdown.includes('skip me')&&r.links[0]==='https://example.com/bid')(await reader({"html":"<nav>skip me</nav><main><h1>Audit</h1><p>Deadline 12 January</p><a href=\"/bid\">Open</a></main>","source":"https://example.com"})))
})
test("no hidden text",async()=>{
  assert.ok((r=>r.markdown==='Keep')(await reader({"html":"<main>Keep <span hidden>secret</span></main>"})))
})
test("two articles",async()=>{
  assert.ok((r=>r.markdown.includes('two'))(await reader({"html":"<article>one</article><article>two</article>"})))
})
