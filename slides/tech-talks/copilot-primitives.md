---
theme: default
addons:
  - "@/addons/github-copilot"
  - "@/addons/agentic-workflows-ci-cd"
colorSchema: dark
class: gh-copilot-brand gh-ci-cd gh-primitives-deck text-center
defaults:
  class: gh-copilot-brand gh-ci-cd gh-primitives-deck
highlighter: shiki
lineNumbers: false
fonts:
  sans: Mona Sans
  mono: Mona Sans Mono
  local: Mona Sans,Mona Sans Mono
info: |
  ## Copilot Configuration Primitives
  CopilotTraining Tech Talk
drawings:
  persist: false
transition: slide-left
title: Copilot Configuration Primitives
mdc: true
section: Choose and Configure
status: active
updated: 2026-12-15
---

<script setup>
import TitleSlide from './components/structure/TitleSlide.vue'
import CoreQuestionSlide from './components/structure/CoreQuestionSlide.vue'
import TocSlide from './components/structure/TocSlide.vue'
import SectionOpenerSlide from './components/structure/SectionOpenerSlide.vue'
import BeforeAfterSlide from './components/structure/BeforeAfterSlide.vue'
import WhatYouCanDoTodaySlide from './components/structure/WhatYouCanDoTodaySlide.vue'
import ReferencesSlide from './components/structure/ReferencesSlide.vue'
import ThankYouSlide from './components/structure/ThankYouSlide.vue'
import FourCardGridSlide from './components/FourCardGridSlide.vue'
import CodeWithFeaturesSlide from './components/CodeWithFeaturesSlide.vue'
import TwoColPairedConceptsSlide from './components/TwoColPairedConceptsSlide.vue'
import ThreeColumnCardSlide from './components/ThreeColumnCardSlide.vue'
import FrameworkMappingRowsSlide from './components/FrameworkMappingRowsSlide.vue'
import GitHubBrandMark from './components/GitHubBrandMark.vue'
</script>

<!-- SLIDE: Title -->
# Title
<div class="gh-primitives-cover">
  <TitleSlide
    title="Copilot Configuration Primitives"
    subtitle="One Test Task, Four Choices"
    tagline="Give team conventions an owner and observable proof."
    meta="Technical managers · Team leads · Developers"
  >
    <template #logo><GitHubBrandMark class="gh-brand-mark gh-primitives-cover-mark" /></template>
  </TitleSlide>
</div>

<!--
1 min. Total: 31 minutes of content and demo, plus 4 minutes for transitions or recovery.
-->

---

<!-- SLIDE: Core Question -->
# Core Question
<CoreQuestionSlide
  question="How should a team share and verify Copilot guidance?"
  subtext="A checkout team wants consistent tests; its manager chooses ownership, selection, and evidence."
  highlight="Select for the task; validate results independently."
  :cards='[{icon: "🧭", title: "Technical manager", description: "Name the owner, reviewer, and pilot boundary."}, {icon: "🧪", title: "Checkout team", description: "Maintain the test convention and runnable check."}, {icon: "👀", title: "Reviewer", description: "Inspect the evidence and decide on the change."}, {title: "One task", description: "Assess tests for checkout totals."}, {title: "Four choices", description: "Instructions, prompts, skills, and agents."}, {title: "Separate evidence", description: "Delivery, execution, validation, and approval."}]'
/>

<!--
1 min. The same test task makes the choices comparable; none is a prerequisite for another.
-->

---

<!-- SLIDE: Table of Contents -->
# Table of Contents
<TocSlide
  title="One Task, Four Choices"
  subtitle="Instructions → Custom Prompts → Skills → Agents"
  :sections='[{icon: "📋", title: "Instructions", subtitle: "Scope a convention", blurb: "Inspect eligible repository and test guidance.", slide: 4}, {icon: "💬", title: "Custom Prompts", subtitle: "Start a known task", blurb: "A person selects a shared request.", slide: 8}, {icon: "⚡", title: "Skills", subtitle: "Package a workflow", blurb: "Inspect selection and run a real check.", slide: 11}, {icon: "🤖", title: "Agents", subtitle: "Configure a role", blurb: "Select tools and keep human approval.", slide: 16}]'
/>

<!--
1 min. Open the pilot folder in VS Code; the checkout example is the thread through the talk.
-->

---

<!-- SLIDE: Part 1 — Instructions -->
# Instructions
<SectionOpenerSlide
  :partNumber="1"
  title="Instructions"
  subtitle="Give a shared checkout convention an eligible scope."
  :cards='[{icon: "🏠", title: "Repository", blurb: "Shared context for eligible requests."}, {icon: "🎯", title: "Path", blurb: "Match guidance to test files."}, {icon: "🔎", title: "Inspect", blurb: "Look for delivery in the client."}]'
  :terminal='{context: "Workspace: examples/team-pilot", detail: "The checkout team owns and reviews the guidance."}'
/>

<!--
1 min. Instructions provide guidance when eligible; client and settings matter.
-->

---

<!-- SLIDE: Four Independent Choices -->
# Four Independent Choices
<FourCardGridSlide
  :partNumber="1"
  pillIcon="🧭"
  pillLabel="Selection"
  title="Choose by selection and role"
  :cards='[{icon: "📋", title: "Instructions", description: "Eligible repository or path guidance supplies context."}, {icon: "💬", title: "Prompt", description: "A person explicitly starts a repeatable request."}, {icon: "⚡", title: "Skill", description: "Copilot can discover a task workflow; a person can select it."}, {icon: "🤖", title: "Agent", description: "A selected role configures behavior and available tools."}]'
  :insight='{icon: "🔗", text: "Complementary choices: each can stand alone; none requires a progression."}'
  :progressDots='{current: 1, total: 3, activeColor: "bg-cyan-400 shadow-lg shadow-cyan-500/50"}'
/>

<!--
2 min. Ask which selector fits the checkout task; a one-off detail can stay in the request.
-->

---

<!-- SLIDE: Scope Checkout Guidance -->
# Scope Checkout Guidance
<CodeWithFeaturesSlide
  :partNumber="1"
  pillIcon="📋"
  pillLabel="Instructions · Checkout"
  title="Match guidance to checkout tests"
  codePosition="left"
  :code='{language: "markdown", filename: ".github/instructions/tests.instructions.md", content: "&#45;&#45;&#45;\napplyTo: &#39;tests/**/*.cjs&#39;\n&#45;&#45;&#45;\n\n# Checkout test conventions\n- Name each test for an observable checkout behavior.\n- Keep monetary values as integer cents."}'
  :features='[{icon: "🎯", title: "Path selector", description: "tests/cart.test.cjs is the intended match."}, {icon: "🏠", title: "Repository guidance", description: ".github/copilot-instructions.md shares the baseline task and check."}, {icon: "📄", title: "AGENTS.md", description: "Another supported instruction format, with its own discovery rules."}]'
  :progressDots='{current: 2, total: 3, activeColor: "bg-cyan-400 shadow-lg shadow-cyan-500/50"}'
/>

<!--
1.5 min. AGENTS.md guides an existing agent on supported harnesses; it is not a custom agent definition.
-->

---

<!-- SLIDE: Inspect Instruction Delivery -->
# Inspect Instruction Delivery
<ThreeColumnCardSlide
  :partNumber="1"
  pillIcon="🔎"
  pillLabel="Instructions · Evidence"
  title="Inspect delivery, then validate"
  :columns='[{icon: "👩‍💻", title: "Ask in VS Code", description: "With the pilot open, ask Copilot to assess tests/cart.test.cjs."}, {icon: "📎", title: "Inspect", description: "Look for applicable files in References or Agent Debug, where available."}, {icon: "✅", title: "Review", description: "Run the check and review the proposed diff separately."}]'
  :insight='{icon: "ℹ️", text: "Illustrative inspection step: no live instruction delivery was observed. If missing, check workspace, client, settings, and file match."}'
  :progressDots='{current: 3, total: 3, activeColor: "bg-cyan-400 shadow-lg shadow-cyan-500/50"}'
/>

<!--
1.5 min. A reference indicates delivery, not adherence; a test result does not prove delivery or approval.
-->

---

<!-- SLIDE: Part 2 — Custom Prompts -->
# Custom Prompts
<SectionOpenerSlide
  :partNumber="2"
  title="Custom Prompts"
  subtitle="Let a teammate explicitly start a repeatable checkout assessment."
  :cards='[{icon: "💬", title: "Select", blurb: "A person invokes the named prompt."}, {icon: "🧪", title: "Assess", blurb: "Use the same checkout test task."}, {icon: "👀", title: "Review", blurb: "A human decides on the proposal."}]'
  :terminal='{context: "/assess-cart-tests", detail: "The checkout team maintains the shared request."}'
/>

<!--
1 min. A prompt is an explicit reusable request, independently useful without a skill or agent.
-->

---

<!-- SLIDE: Explicit Checkout Prompt -->
# Explicit Checkout Prompt
<CodeWithFeaturesSlide
  class="gh-compact-code"
  :partNumber="2"
  pillIcon="💬"
  pillLabel="Prompt · Checkout"
  title="A teammate selects the test task"
  codePosition="left"
  :code='{language: "markdown", filename: ".github/prompts/assess-cart-tests.prompt.md", content: "Assess test coverage for `src/cart.cjs` using\n`tests/cart.test.cjs`.\nRun `node .github/skills/test-cart/scripts/run-checks.mjs`\nif terminal execution is available and approved.\nReport the command and actual result, identify one\nuseful test gap, and propose the smallest test change.\nAsk a human to approve the change."}'
  :features='[{icon: "▶️", title: "Input", description: "In a VS Code Local session, select /assess-cart-tests."}, {icon: "📋", title: "Expected output", description: "Actual check result, a test gap, and a reviewable proposal."}, {icon: "👤", title: "Authority", description: "The prompt requests execution; it does not grant permission."}]'
  :progressDots='{current: 1, total: 2, activeColor: "bg-blue-400 shadow-lg shadow-blue-500/50"}'
/>

<!--
2 min. Show the real prompt excerpt. Terminal use depends on availability and approval.
-->

---

<!-- SLIDE: Prompt Response and Review -->
# Prompt Response and Review
<TwoColPairedConceptsSlide
  :partNumber="2"
  pillIcon="👀"
  pillLabel="Prompt · Review"
  title="A proposal needs an actual result"
  :left='{header: "Illustrative Copilot response", icon: "💬", items: ["Baseline not run in this session.", "A 100% discount test could check the zero-total boundary.", "Requesting review before adding it."]}'
  :right='{header: "Human reviewer", icon: "👤", items: ["Check the proposed assertion against requirements.", "Run the baseline or inspect an actual tool result.", "Approve or reject the proposed change."]}'
  :insight='{icon: "ℹ️", text: "This response illustrates the workflow; no AI session was observed."}'
  :progressDots='{current: 2, total: 2, activeColor: "bg-blue-400 shadow-lg shadow-blue-500/50"}'
/>

<!--
1 min. The prompt describes desired output; a model response alone is not evidence that a command ran.
-->

---

<!-- SLIDE: Part 3 — Skills -->
# Skills
<SectionOpenerSlide
  :partNumber="3"
  title="Skills"
  subtitle="Make the checkout workflow available on demand and verify its check."
  :cards='[{icon: "🔍", title: "Discover", blurb: "Copilot may select a relevant skill."}, {icon: "⌨️", title: "Invoke", blurb: "A person can select /test-cart."}, {icon: "🧪", title: "Run", blurb: "The optional script runs Node checks."}]'
  :terminal='{context: "SKILL.md + optional resources", detail: "The executable check works independently of Copilot."}'
/>

<!--
0.5 min. Skills are another independent choice; script resources are optional.
-->

---

<!-- SLIDE: Skill Discovery and Invocation -->
# Skill Discovery and Invocation
<CodeWithFeaturesSlide
  class="gh-compact-code"
  :partNumber="3"
  pillIcon="⚡"
  pillLabel="Skill · Checkout"
  title="Describe when the skill helps"
  codePosition="left"
  :code='{language: "markdown", filename: ".github/skills/test-cart/SKILL.md", content: "&#45;&#45;&#45;\nname: test-cart\ndescription: Assess checkout-total test coverage,\n  run the team pilot&#39;s Node checks, and propose\n  a test for a coverage gap.\n&#45;&#45;&#45;\n\n1. Inspect src/cart.cjs and tests/cart.test.cjs.\n2. Run scripts/run-checks.mjs when approved.\n3. Report the actual result and request review."}'
  :features='[{icon: "🔍", title: "Relevant task", description: "Copilot may discover and load the skill; selection is model-dependent."}, {icon: "⌨️", title: "Explicit option", description: "A teammate can invoke /test-cart on a supporting VS Code client."}, {icon: "📦", title: "Optional resources", description: "SKILL.md is required; this skill also includes a runnable script."}]'
  :progressDots='{current: 1, total: 4, activeColor: "bg-indigo-400 shadow-lg shadow-indigo-500/50"}'
/>

<!--
1.5 min. This is a condensed excerpt of the real SKILL.md, not proof of activation.
-->

---

<!-- SLIDE: Inspect Skill Activation -->
# Inspect Skill Activation
<TwoColPairedConceptsSlide
  :partNumber="3"
  pillIcon="🔎"
  pillLabel="Skill · Inspection"
  title="Inspect selection on the target client"
  :left='{header: "Try the task", icon: "💬", items: ["Open examples/team-pilot in VS Code.", "Ask Copilot to assess checkout test coverage.", "Or explicitly select /test-cart."]}'
  :right='{header: "Inspect the trace", icon: "📎", items: ["Look for skill loading and tool activity where available.", "If missing, check discovery, settings, and the task.", "Treat the AI response as illustrative until observed."]}'
  :insight='{icon: "ℹ️", text: "Live skill activation was not observed in the local Node checks."}'
  :progressDots='{current: 2, total: 4, activeColor: "bg-indigo-400 shadow-lg shadow-indigo-500/50"}'
/>

<!--
1 min. Distinguish client discovery from the separate Node commands on the next slide.
-->

---

<!-- SLIDE: Runnable Checkout Checks -->
# Runnable Checkout Checks
<CodeWithFeaturesSlide
  class="gh-compact-code"
  :partNumber="3"
  pillIcon="🧪"
  pillLabel="Skill · Local Demo"
  title="Run the baseline and deliberate failure"
  codePosition="left"
  :code='{language: "shell", filename: "From repository root", content: "cd tech-talks/copilot-primitives/examples/team-pilot\nnode .github/skills/test-cart/scripts/run-checks.mjs\n# observed: 3 pass, 0 fail; exit 0\n\nnode .github/skills/test-cart/scripts/run-checks.mjs --known-failure\n# observed: 3 pass, 1 fail; exit 1\n# AssertionError: 800 !== 700"}'
  :features='[{icon: "🧮", title: "Domain result", description: "20% off 1,000 cents is 800; the deliberate expectation is 700."}, {icon: "🔁", title: "Recovery", description: "Rerun the baseline without the flag; investigate unexpected results."}, {icon: "👀", title: "Scope", description: "The three passing checks are evidence for those tests, not complete coverage."}]'
  :progressDots='{current: 3, total: 4, activeColor: "bg-indigo-400 shadow-lg shadow-indigo-500/50"}'
/>

<!--
2 min including demonstration. These are observed local Node results, not observed Copilot tool calls. Rerun the baseline after the deliberate failure.
-->

---

<!-- SLIDE: Evidence and Skill Sources -->
# Evidence and Skill Sources
<FrameworkMappingRowsSlide
  :partNumber="3"
  pillIcon="📎"
  pillLabel="Skill · Evidence"
  title="Keep evidence claims distinct"
  :rows='[{label: "Delivery", description: "Client reference or trace shows applicable guidance was loaded.", tag: "inspect"}, {label: "Execution", description: "Actual tool output shows whether a command ran.", tag: "tool result"}, {label: "Validation", description: "Node exit and assertions show the checkout check result.", tag: "exit 0 / 1"}, {label: "Acceptance", description: "A human reviews the diff and decides whether to approve.", tag: "review"}]'
  footnote="Optional sources: marketplace preview availability varies; MCP-supplied skills have a separate provider and setup."
  :progressDots='{current: 4, total: 4, activeColor: "bg-indigo-400 shadow-lg shadow-indigo-500/50"}'
/>

<!--
1 min. Review provider, files, setup and permissions before adopting external resources. No external skill behavior was tested here.
-->

---

<!-- SLIDE: Part 4 — Agents -->
# Agents
<SectionOpenerSlide
  :partNumber="4"
  title="Agents"
  subtitle="Configure a planning role while the human retains the implementation decision."
  :cards='[{icon: "🎭", title: "Role", blurb: "Plan one checkout test improvement."}, {icon: "🔎", title: "Tools", blurb: "Select read and search for the planner."}, {icon: "👤", title: "Decision", blurb: "A human reviews and approves changes."}]'
  :terminal='{context: "Cart Test Planner", detail: "A supporting VS Code client interprets the tool selection."}'
/>

<!--
1 min. A custom agent configures a role; it does not itself grant or enforce organizational authorization.
-->

---

<!-- SLIDE: Cart Test Planner -->
# Cart Test Planner
<CodeWithFeaturesSlide
  :partNumber="4"
  pillIcon="🤖"
  pillLabel="Agent · Checkout"
  title="Select read and search for planning"
  codePosition="left"
  :code='{language: "markdown", filename: ".github/agents/cart-planner.agent.md", content: "&#45;&#45;&#45;\nname: Cart Test Planner\ndescription: Plan a checkout-test improvement\n  without editing files.\ntools: [&#39;read&#39;, &#39;search&#39;]\n&#45;&#45;&#45;\n\nInspect src/cart.cjs and tests/cart.test.cjs.\nIdentify a gap and propose a small test change.\nGive the human the baseline command to run separately."}'
  :features='[{icon: "🔎", title: "Intended tools", description: "Read and search only; no terminal or write tools are selected."}, {icon: "👤", title: "Human action", description: "A teammate runs the baseline separately and reviews the plan."}, {icon: "📎", title: "Inspection", description: "Select the agent and inspect actual tool activity in the target client."}]'
  :progressDots='{current: 1, total: 3, activeColor: "bg-purple-400 shadow-lg shadow-purple-500/50"}'
/>

<!--
2 min. This excerpt retains the actual tool selection. The VS Code client and its available tools determine behavior.
-->

---

<!-- SLIDE: Planning and Authority -->
# Planning and Authority
<TwoColPairedConceptsSlide
  :partNumber="4"
  pillIcon="👥"
  pillLabel="Agent · Authority"
  title="The planner proposes; a human decides"
  :left='{header: "Cart Test Planner", icon: "🤖", items: ["Inspect checkout code and tests with selected tools.", "Propose a test gap and a small change.", "Give the human the baseline command."]}'
  :right='{header: "Human reviewer", icon: "👤", items: ["Run or inspect the actual test result.", "Review the proposed assertion and diff.", "Approve, reject, or escalate implementation."]}'
  :insight='{icon: "ℹ️", text: "A blocked write was not observed. Tool selection is an intended boundary, not a security sandbox."}'
  :progressDots='{current: 2, total: 3, activeColor: "bg-purple-400 shadow-lg shadow-purple-500/50"}'
/>

<!--
2 min. A supporting client, tools, extensions, and organization controls determine actual authority. Inspect a real trace before relying on the boundary.
-->

---

<!-- SLIDE: Operate the Team Pilot -->
# Operate the Team Pilot
<FrameworkMappingRowsSlide
  :partNumber="4"
  pillIcon="🧭"
  pillLabel="Pilot · Ownership"
  title="Give the checkout pilot an owner"
  :rows='[{label: "Own", description: "Checkout team maintains guidance; a reviewer approves changes.", tag: "team"}, {label: "Inspect", description: "Check selectors and tool activity on the intended client.", tag: "trace"}, {label: "Validate", description: "Run the baseline and deliberate failure; investigate unexpected exits.", tag: "Node"}, {label: "Recover", description: "Revert drift, rerun baseline, and escalate permission questions.", tag: "rollback"}]'
  footnote="The manager defines the scope and reviewer before the pilot begins."
  :progressDots='{current: 3, total: 3, activeColor: "bg-purple-400 shadow-lg shadow-purple-500/50"}'
/>

<!--
2 min. A missing reference, unexpected test result, or unconfirmed tool boundary is a signal to pause and investigate.
-->

---

<!-- SLIDE: Before and After -->
# Before and After
<BeforeAfterSlide
  header="Make a shared checkout workflow reviewable"
  :leftItems='["A convention lives in individual requests", "The repeated task must be restated", "Results and delivery can be conflated", "Ownership and rollback are implicit"]'
  :rightItems='["The team selects a fitting shared artifact", "A teammate invokes or discovers the task", "Actual evidence stays separate from approval", "An owner reviews and can revert the pilot"]'
  :metrics='[{value: "1", detail: "checkout task in the local pilot"}, {value: "3/3", detail: "baseline checks passed locally"}, {value: "1", detail: "deliberate failing assertion"}]'
/>

<!--
2 min. The comparison is a proposed team practice, not a measured improvement. Numbers describe the local fixture only.
-->

---

<!-- SLIDE: What You Can Do Today -->
# What You Can Do Today
<WhatYouCanDoTodaySlide
  :today='["Pick one recurring test task and an owner.", "Identify the target client and relevant files.", "Inspect a reference or document the discovery gap."]'
  :thisWeek='["Add a prompt or skill for the task.", "Run the existing check and capture its exit.", "Review the proposed test and diff."]'
  :thisMonth='["Pilot a planning role with a reviewer.", "Inspect actual tool activity where available.", "Document rollback and escalate unclear permissions."]'
  footer="Choose the selector, name the owner, and make the evidence reproducible."
/>

<!--
2 min. Transfer: what task in your own repository, who can act, who approves, and what evidence would change the decision?
-->

---

<!-- SLIDE: References -->
# References
<ReferencesSlide
  :groups='[{title: "📖 VS Code documentation", color: "cyan", items: [{href: "https://code.visualstudio.com/docs/agent-customization/custom-instructions", label: "Custom instructions", description: "Scope and discovery"}, {href: "https://code.visualstudio.com/docs/agent-customization/prompt-files", label: "Prompt files", description: "Explicit task invocation"}, {href: "https://code.visualstudio.com/docs/agent-customization/agent-skills", label: "Agent skills", description: "Discovery and resources"}, {href: "https://code.visualstudio.com/docs/agent-customization/custom-agents", label: "Custom agents", description: "Roles and tool selection"}]}, {title: "🔗 Further context", color: "purple", items: [{href: "https://docs.github.com/en/copilot/reference/custom-instructions-support", label: "Instruction support", description: "Copilot experience matrix"}, {href: "https://code.visualstudio.com/updates/v1_148", label: "VS Code 1.148", description: "MCP skill provider boundary"}, {label: "examples/team-pilot", description: "Runnable checkout fixture in the talk repository"}]}]'
/>

<!--
0.5 min. References are for lookup; the full README links to the runnable example and supporting docs.
-->

---

<!-- SLIDE: Thank You -->
# Thank You
<ThankYouSlide
  title="One Task, Four Choices"
  subtitle="Choose, verify, and maintain shared Copilot guidance"
  :cards='[{value: "Select", detail: "Choose an independent fitting primitive."}, {value: "Prove", detail: "Inspect delivery and run a real check."}, {value: "Own", detail: "Name a reviewer and recovery path."}]'
  prompt="Which team task would you pilot, and who would approve the result?"
>
  <template #logo><GitHubBrandMark class="gh-brand-mark" /></template>
</ThankYouSlide>

<!--
0.5 min. Reserve four additional minutes across the talk for demo recovery or transition; maximum 35 minutes.
-->
