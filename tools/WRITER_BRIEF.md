# Prepverse module writer brief

Repo: ~/projects/personal/prepverse (static site, GitHub Pages). You write course MODULE FILES only.

## File format (exact)
One file per module: `courses/<course>/<module>.js`, a single statement:

```js
PVC_D['<course>/<module>']={"meta":{"stack":"<Stack name>","title":"<Stack>: <Level>","desc":"one or two sentences"},
"lessons":[{"t":"Lesson title","mins":30,"html":"<p>...</p>","iq":[["Question?","<p>answer html</p>"]]}],
"quiz":[["Question?",["opt A","opt B","opt C","opt D"],1,"why the answer is right"]],
"recap":"<ul><li>...</li></ul>"};
```
Generate it with a small Python or Node script that builds the data as objects and writes JSON (never hand-escape JSON). Put such generator scripts in the session scratchpad, not in the repo.
Look at `courses/senior/k8s-1.js` and `courses/senior/go-3.js` for the style. Engine: `course.js`.

## HTML you may use inside `html`
`<h2>`,`<h3>`,`<p>`,`<ul>/<ol>`,`<b>`,`<code>`, tables wrapped `<div class="tw"><table>...</table></div>`,
code `<pre><code class="language-java">...</code></pre>` (escape `<`,`>`,`&` inside code as entities),
ASCII diagrams `<pre class="diagram"><code class="language-text">...</code></pre>`, inline `<svg>` (use `currentColor`, viewBox, no fixed colors that break dark mode),
callouts `<div class="call key"><b>Key idea</b>...</div>`, `<div class="call mis"><b>Common mistake</b>...</div>`, `<div class="call tip"><b>Interview tip</b>...</div>`.
Optional further reading only at the very end of a lesson: `<h3>Further reading (optional)</h3><ul><li><a href="...">...</a></li></ul>`.

## Content standard (hard)
- Complete curriculum, scratch to expert, textbook quality: each lesson teaches from first principles, then builds up: prose explanation, a diagram, worked example and/or runnable code, callouts, edge cases, production notes. Typical lesson 1,200-3,000 words of html. 4-7 lessons per module. Lesson `mins` realistic (20-50).
- `iq`: 2-5 interview questions per lesson with full model answers (small section; teaching is the main part).
- `quiz`: 8-12 questions per module, 4 options, correct index (0-based), explanation. Vary the correct index.
- `recap`: bullet summary of the module.
- Self-contained: the learner never needs to leave the site.
- Generic only: no personal names, employers, salaries, internal system names. No "N-day plan" / crash / "last day before interview" framing.
- DSA: problem statements in your own words (never copy LeetCode text), examples, intuition, complexity, full Java solution.
- Correctness matters. Be conservative when unsure; no invented numbers presented as facts.
- Nothing stubbed, no "coming soon", no TODO.

## Fold old material
If your course has a `rev.js` (old summary sheets), read the lessons matching your topics and make sure every fact in them is also taught in your modules.

## After EACH finished module
1. `node --check courses/<course>/<module>.js`
2. `node tools/build.js` (must report no ERROR for your module; it rewrites manifests: do NOT commit manifests or courses/index.js, the coordinator does)
3. `git add courses/<course>/<module>.js && git commit -m "<Course>: <module title>"` then `git pull --rebase --autostash -q && git push -q`. If git reports an index.lock or a rejected push (other writers work in parallel), wait a few seconds and retry. Never mention Claude or Anthropic in commits. Never use `git add -A`, never commit other files, never reset/stash others' work.
Do not edit course.js, index.html, tools/build.js or other writers' files.

When done, reply with: modules written, lesson count per module, anything left unfinished.
