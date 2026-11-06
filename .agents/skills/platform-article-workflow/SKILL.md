---
name: platform-article-workflow
description: Draft, revise, verify, preview, and archive long-form platform articles in this repository for X Article and WeChat. Use for article planning, argument restructuring, mathematical or technical review, visual-asset planning, final prose cleanup, publication handoff, or post-publication metadata updates. Do not use for ordinary Zola posts, legacy migration, or site UI work.
---

# Platform Article Workflow

Develop one canonical Markdown source into a rigorous, readable article and a
low-friction X/WeChat handoff. Follow the editorial principles and platform
contracts in the repository root's `AGENTS.md`; this skill owns editing steps
and review criteria.

## Establish The Task

Identify whether the user is brainstorming, drafting, revising, preparing a
platform handoff, or archiving a published article. Do not implement while the
user is still discussing structure or explicitly asks for a plan.

Before editing:

- Read the current article, its frontmatter, article-local assets, and relevant
  published articles.
- Inspect the current diff. Treat the user's latest manual edits as
  authoritative.
- Use available manual revisions and published passages to identify the
  author's rhythm, humor, and degree of certainty. Carry those choices into
  the edit without turning individual jokes or phrases into a template.
- Recover the target reader, the article's one-sentence claim, and its role in
  the surrounding series. Reconcile earlier outlines with the latest user
  decisions before treating an old requirement as current.
- Preserve supplied facts, screenshots, intentional line breaks, and
  argument-bearing emphasis. Distinguish stories intended for the article
  from personal background shared to guide the editor.

Apply the root instructions' final-edit boundary to the scope of this revision.

## Build The Argument

Before drafting prose, create or audit a compact argument map that records the
central claim, reader assumptions, and, for every section, the question it
answers, the understanding or choice it changes, its evidence, and any visual
purpose. Keep this brief; no separate document is required. Then:

1. Establish the situation and central question in the opening. If a summary
   is useful, distinguish its purpose from the opening and final judgment.
2. Choose examples that make the section's question easier to answer. Explain
   how the example maps back to the real situation and where the analogy ends.
3. Introduce concepts, notation, and data definitions before using them. For
   each formula or numerical example, identify the insight it adds and weigh
   that benefit against the effort needed to understand its assumptions.
4. Follow the reader's reasoning when joining or separating sections. Add a
   transition where the connection needs explanation. When the scope changes,
   reassess earlier formulas and assets against the new argument; preserve
   useful reasoning for another article when appropriate.
5. Read each section through and answer its opening question using only what
   it established. If the answer remains unclear, revise the explanation or
   reconsider the section before polishing its wording or producing assets.

Keep author/editor clarification out of reader-facing prose unless readers
need that context to understand or evaluate the argument.

## Audit Technical Claims

Verify current or externally checkable claims with primary sources before
presenting them as facts. Separate sourced facts, mathematical derivations,
illustrative assumptions, personal observations, and opinions.

For mathematical or finance-heavy articles:

- Define random variables, units, signs, and time horizons before deriving a
  result.
- Treat trading expectation as net of commissions, exchange and regulatory
  fees, bid-ask spread, slippage or market impact, financing, borrow costs,
  taxes, and other applicable friction.
- Keep expected value, trade frequency, position sizing, arithmetic return,
  geometric or log growth, path dependence, drawdown, and ruin risk distinct.
- Check arithmetic independently and test boundary cases before simplifying
  the explanation.
- Check what the quantities mean as well as whether the arithmetic works.
  Distinguish assumed inputs from measured ones and identify what the result
  supports outside the example. When a real-world numerical estimate cannot be
  justified, explain how observable costs, constraints, or consequences change
  the choice.
- Do not generalize from one strategy, asset, sample path, or market regime
  beyond the stated assumptions.

## Edit The Prose

Compare the revision with the voice references selected at the start. Check
that edits preserve concrete stakes, sentence rhythm, and the author's
judgment while keeping qualifications that affect its validity.

Read the opening, any summary, section endings, and conclusion together. Cut
repeated claims and retellings of screenshots unless they add interpretation.
Retain transitions that connect ideas and details that make the situation
recognizable, even when they make the article longer. Check that the conclusion
delivers the intended judgment rather than weakening it into generic balance.

Use `**bold**` for central claims, `*italics*` for caveats or tonal asides, and
`~~strikethrough~~` only for deliberate rhetorical correction. Avoid emphasis
spam.

Once structure and correctness are stable, use the installed `stop-slop` skill
for a final pass when available. Evaluate its suggestions against the sentence's
purpose and the author's voice; repeated wording or a familiar transition alone
is not a reason to remove it.

## Manage Evidence And Assets

- Generate assets only after the article structure and data definitions are
  stable. Before drawing each teaching figure, identify the relationship it
  explains and how the composition will show it.
- Keep source images and generated assets beside the article source.
- Preserve original screenshots. Crop or reframe only for a stated readability
  or platform constraint, and keep the original.
- Give every generated or processed image a same-basename Markdown sidecar
  recording its prompt or reproducible processing notes.
- For data charts, record the source, baseline, calculation, and transformations
  in the sidecar. Label non-data explanatory images as schematics.
- Inspect teaching figures at their intended mobile display width. Check that
  comparisons and branch directions are clear, labels remain readable, and
  the reader can find necessary assumptions in the figure or adjacent prose.
  If understanding still depends on reading paragraphs inside boxes, redesign
  the figure or keep the explanation as prose.
- Use a `-x` variant only when X needs different framing; keep the canonical
  image for review and WeChat.
- Prepare a 5:2 X cover and a distinct `x_caption` before publication handoff.

## Hand Off To Platforms

Keep platform-specific transformation in the existing exporter rather than
manually forking the article source.

Before handoff:

1. Confirm title, X caption, body, images, formulas, tables, code blocks,
   citations, disclaimer, and prior-article links.
2. Link another platform article through its relative source path so the
   exporter can select the correct platform URL.
3. Run:

   ```bash
   nix develop -c npm run test:platform-export
   nix develop -c npm run export:platform
   nix develop -c npm run build
   git diff --check
   ```

4. Start `nix develop -c npm run preview:platform -- <slug>` automatically when
   the article is ready for publication review. Report the LAN URL.
5. Leave final copy edits to the user.

For WeChat publication, run the official API dry-run first. If its compact HTML
exceeds the platform limit, preserve the approved renderer and use
`nix develop -c npm run wechat:handoff -- <slug>` rather than restyling the
article in another editor. The handoff uploads image assets, then relies on the
COSE browser extension and the user's logged-in WeChat session to populate and
save a draft. Require a final check in the WeChat backend because browser
automation can drift when the editor DOM changes.

Do not create or update a WeChat draft, publish externally, commit, or push
unless the user explicitly requests that action. Never run the general exporter
and WeChat draft command concurrently.

## Archive Publication

After the user supplies the published URLs:

- Set `status`, `published_date`, `x_url`, and `wechat_url` in the source
  frontmatter.
- Add a Chinese-only article only to the Chinese investment-education project
  archive. Update the English archive only when an English translation or
  mirror was explicitly requested.
- Preserve platform identity: X output links to prior X publications and
  WeChat output links to prior WeChat publications.
- Re-run the exporter tests and site build before handoff.
