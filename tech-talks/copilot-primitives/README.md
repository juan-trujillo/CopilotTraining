---
status: active
updated: 2026-12-14
section: "Choose and Configure"
audience: [developer, team-lead, platform-engineer]
level: foundational
duration: 35
format: core-talk
decision: "Where can a team encode, verify, and maintain shared Copilot guidance?"
prerequisites: [surfaces]
related: [agent-dev-loop, copilot-hooks, enterprise-patterns]
references:
  - url: https://docs.github.com/en/copilot/reference/custom-instructions-support
    label: "Custom instruction support by Copilot experience"
    verified: 2026-12-14
  - url: https://code.visualstudio.com/docs/agent-customization/custom-instructions
    label: "Instruction selectors and supported clients"
    verified: 2026-12-14
  - url: https://code.visualstudio.com/docs/agent-customization/prompt-files
    label: "Explicit prompt-file workflows"
    verified: 2026-12-14
  - url: https://code.visualstudio.com/docs/agent-customization/agent-skills
    label: "Skill discovery and optional resources"
    verified: 2026-12-14
  - url: https://code.visualstudio.com/docs/agent-customization/custom-agents
    label: "Custom agent roles and tool selection"
    verified: 2026-12-14
  - url: https://code.visualstudio.com/updates/v1_148
    label: "Skills over MCP release-note boundary"
    verified: 2026-12-14
---

# Copilot Configuration Primitives: One Test Task, Four Choices

> **The question:** How can a technical manager choose and verify shared Copilot guidance for a recurring repository task?

**Duration:** Up to 35 minutes | **Audience:** Technical managers, team leads, developers

The 35-minute budget includes the demonstration and recovery time: opening
(3 minutes), instructions (6), prompts (4), skills (6), agents (7), team
application and closing (5), and transition or recovery buffer (4).

A team maintaining a checkout service wants consistent tests for the total calculation. The technical manager must decide where the team's convention belongs, who owns it, how the task is selected, and what evidence justifies accepting a change. The same decision also needs a recovery path when the guidance or its results drift.

> **The Core Insight:** Choose guidance by how it is selected and who may act; validate the result independently of whether the guidance loaded.

The four choices below are **complementary, not a mandatory hierarchy**. A team can use any one independently: instructions supply eligible context, a prompt explicitly starts a task, a skill supplies an on-demand workflow, and an agent configures a role and its available tools. The checkout task makes the differences observable without assuming that one primitive inherits or invokes another.

**Main artifact:** [`examples/team-pilot/`](examples/team-pilot/) is a self-contained Node.js example with repository and path instructions, a prompt, a skill with a runner, and a planning agent. It has no package dependencies. The other files under [`examples/`](examples/) are historical illustrations, not validated production-ready configurations.

<!-- 🎬 MAJOR SECTION: Instructions -->
## 1. Instructions: scope the shared convention

For the pilot, the checkout team owns both files and reviews changes alongside the code. Open `examples/team-pilot/` as the workspace folder in VS Code. For the VS Code Copilot harness, repository instructions and matching path instructions can provide context to eligible chat requests; the selected harness, session, settings, file location, and task determine what is available. Other Copilot surfaces have their own support matrix. Do not assume every interaction or inline completion receives these files.[^1][^2]

**Repository guidance — [`.github/copilot-instructions.md`](examples/team-pilot/.github/copilot-instructions.md):**

```markdown
# Team pilot conventions

- The shared task is to assess and improve tests for `src/cart.cjs`.
- Use Node's built-in test runner and strict assertions; add no dependencies.
- Run `node .github/skills/test-cart/scripts/run-checks.mjs` to check the baseline.
- Propose changes for human review; do not claim approval or an unrun check.
```

**Targeted guidance — [`.github/instructions/tests.instructions.md`](examples/team-pilot/.github/instructions/tests.instructions.md):**

```markdown
---
applyTo: "tests/**/*.cjs"
---

# Checkout test conventions

- Name each test for an observable checkout behavior.
- Keep monetary values as integer cents.
- Include a boundary case and a rejected input when relevant.
```

The `applyTo` glob selects matching files as task context; `tests/cart.test.cjs` is the intended match. `AGENTS.md` is another instruction format on supported harnesses, with its own discovery rules; it is guidance for an existing agent, not a custom agent definition.[^1]

**Inspect, then validate.** In an eligible VS Code session, ask Copilot to assess `tests/cart.test.cjs`; inspect the response's References section or Agent Debug panel, where available, for the applicable files.[^1][^6] A reference is evidence of delivery, not proof the instructions were followed. A deterministic test result is evidence about the code, not proof Copilot loaded a file. Human review is a separate acceptance decision. If a reference is missing, check the workspace, harness, settings, and file match before interpreting the answer; do not infer a product failure from an unobserved trace.

<!-- 🎬 MAJOR SECTION: Custom Prompts -->
## 2. Custom prompts: request the same task explicitly

A prompt file is useful when the team wants a named, repeatable request selected by a person. In a VS Code Local session with the pilot open, `/assess-cart-tests` invokes this workspace prompt.[^3]

**Explicit task — [`.github/prompts/assess-cart-tests.prompt.md`](examples/team-pilot/.github/prompts/assess-cart-tests.prompt.md):**

```markdown
---
description: Assess the checkout-total tests and propose one useful addition.
---

Assess test coverage for `src/cart.cjs` using `tests/cart.test.cjs`.
Run `node .github/skills/test-cart/scripts/run-checks.mjs` if terminal
execution is available and approved. Report the command and actual result,
identify one useful test gap, and propose the smallest test change.
Ask a human to approve the change; do not claim it was applied or approved.
```

The named selector is the slash command; the team owning the tests maintains the file. The prompt requests execution, but its prose does not grant tool permissions or establish approval. One candidate gap is the 100% discount boundary: a reviewer can check that proposed assertion against the implementation and team requirements before accepting it.

**Illustrative AI response, not an observed session:** “The baseline was not run in this session. A 100% discount test could check the zero-total boundary. Requesting review before adding it.” Any live claim about a command requires an actual tool result.

<!-- 🎬 MAJOR SECTION: Skills -->
## 3. Skills: package the workflow and prove the check

The same checkout assessment can be packaged as a skill. In supported VS Code sessions, Copilot can discover a skill from its description and load its instructions when relevant; a person can also invoke it as `/test-cart`. Automatic selection is model-dependent, not a guarantee. A prompt is an explicitly invoked task; a skill can be discovered on demand or explicitly selected. A skill needs a `SKILL.md`; scripts and other resources are optional. This example includes a script because the team wants a repeatable check.[^4]

**On-demand workflow — [`.github/skills/test-cart/SKILL.md`](examples/team-pilot/.github/skills/test-cart/SKILL.md):**

```markdown
---
name: test-cart
description: Assess checkout-total test coverage, run the team pilot's Node checks, and propose a test for a coverage gap.
---

# Assess checkout tests

1. Inspect `src/cart.cjs` and `tests/cart.test.cjs`.
2. With terminal execution available and approved, run
   `node .github/skills/test-cart/scripts/run-checks.mjs` from the pilot root.
   The runner is in [scripts/run-checks.mjs](scripts/run-checks.mjs).
3. Report the actual command, exit status, and a useful coverage gap. Propose
   the smallest additional test and ask a human to approve it.
4. If the check cannot run, say so; do not invent output or approval.
```

The [runner](examples/team-pilot/.github/skills/test-cart/scripts/run-checks.mjs) invokes Node's built-in test runner and propagates its exit status. It is independently executable; no Copilot account or network is needed for either check. From the repository root:

```sh
cd tech-talks/copilot-primitives/examples/team-pilot
node .github/skills/test-cart/scripts/run-checks.mjs
node .github/skills/test-cart/scripts/run-checks.mjs --known-failure
```

**Observed local output, abbreviated** (Node v26.13.0; ordering and formatting can vary):

```text
baseline:       tests 3, pass 3, fail 0; exit 0
known failure:  tests 4, pass 3, fail 1; exit 1
                AssertionError: 800 !== 700
```

The second command deliberately adds [`fixtures/known-failure.cjs`](examples/team-pilot/fixtures/known-failure.cjs), whose expectation is wrong: a 20% discount on 1,000 cents yields 800 cents, not 700. The baseline excludes that fixture. The nonzero exit is the normal test-runner failure signal, not a fabricated Copilot trace. Re-run the baseline without the flag to recover. A passing baseline verifies these three checks only; it does not prove complete coverage or approve a proposed change.

**Adoption boundary:** A marketplace skill may be sourced from a different publisher and installed at a different scope. Review its source, files, setup, permissions, and team approval before using it; marketplace availability and preview policy vary.[^4] VS Code release notes also list skills represented over MCP. A server-supplied skill has a provider and setup lifecycle distinct from this repository-owned folder; validate it on the same known task and check its actual availability in the chosen environment.[^4][^7]

<!-- 🎬 MAJOR SECTION: Agents -->
## 4. Agents: bound the planning role and the decision

For the same test task, a manager may want a planning-only interaction. The following agent asks to read and search, identify a gap, and return a plan. The human runs the baseline separately and decides whether to approve implementation.

**Planning role — [`.github/agents/cart-planner.agent.md`](examples/team-pilot/.github/agents/cart-planner.agent.md):**

```markdown
---
name: Cart Test Planner
description: Plan a checkout-test improvement without editing files.
tools: ['read', 'search']
---

Inspect `src/cart.cjs` and `tests/cart.test.cjs`. Identify one useful test
gap and propose a small test change. Give the human the baseline command
`node .github/skills/test-cart/scripts/run-checks.mjs` to run separately.
Report any evidence actually available, and ask for human approval before
implementation. Do not claim to have run a command or changed a file.
```

VS Code documents `read` and `search` for a read-only custom-agent example.[^5] Select **Cart Test Planner** in the intended VS Code harness and inspect the agent configuration and actual tool activity. The allowlist expresses the intended tool boundary for a supporting client; this example has not demonstrated a blocked write, and instructions alone do not enforce security or approval. Client, tool, extension, and organizational controls determine actual authority. Do not treat the agent as a security sandbox.

### Choose and operate a small pilot

| Decision | Pilot choice | Evidence and recovery |
|---|---|---|
| **Owner** | Checkout team maintains the files; a designated reviewer approves changes. | Review the configuration and test diff in a pull request. |
| **Selector** | Repository or matching test path; explicit `/assess-cart-tests`; relevant or explicit `/test-cart`; selected planner. | Inspect eligible files and actual references or tool activity on the chosen surface. If missing, check discovery and settings. |
| **Validation** | Run the baseline and the intentional failure fixture locally. | Exit 0 for baseline; nonzero with `800 !== 700` for the fixture. A different result triggers investigation before adoption. |
| **Approval** | The human reviewer decides whether a proposed test and any implementation change are acceptable. | Check the diff, actual test output, and review record; a model response is not approval. |
| **Rollback** | Revert the pilot customization change if selectors, output, or ownership drift. | Re-run the baseline and keep the last reviewed configuration; escalate product or permission questions to the workspace administrator. |

**Selection guide:** Stable repository or file-specific convention → instructions. Repeated, deliberately started task → prompt. Reusable task discovered when relevant, optionally with supporting resources → skill. A distinct role with a tool selection → custom agent. For a one-off request, keep context in the request. For access enforcement or required approval, use appropriate platform and repository controls rather than relying on any customization's prose.

✅ **Move toward:** one named owner, an explicit selector, and checks a teammate can reproduce.

🔄 **Move away from:** copying a task recipe into every convention file; keep a shared workflow in a prompt or skill when useful.

🛑 **Move against:** treating a loaded file, a passing test, or a planning agent as evidence of human approval or enforced permissions.

### Apply it to our work

- **15 minutes:** Pick one recurring test task and an owner; list the files and target surface. Inspect one matching instruction reference where supported. Signal: a visible reference or a documented discovery gap.
- **1 hour:** Add one prompt or skill and run the repository's existing check before and after a proposed test. Signal: actual command, exit status, and reviewable diff. If discovery or the baseline fails, pause and repair before sharing the customization.
- **2–4 hours:** Pilot a planning role with a reviewer and a documented revert path. Signal: a recorded tool trace where available, an independent check, and a human acceptance or rejection. Revert the customization if the intended tool boundary or test signal cannot be established.

For transfer, name a task in the team's own repository, the decisive code and test context, who may propose or execute changes, who approves them, and the independent evidence required. A deployment, regulated change, or privileged action needs additional controls appropriate to that workflow.

### Where this pattern fits

These are proposed applications, not measured deployments:

| Task | Decision | Observable outcome |
|---|---|---|
| Checkout calculation | Skill plus existing tests | Baseline exits 0; deliberate wrong expectation exits nonzero. |
| API contract tests | Explicit prompt for recurring review | Reviewer sees a proposed contract assertion and the actual test result. |
| Migration planning | Read/search planning agent | Reviewer receives a plan and independently checks the selected tools and evidence before authorizing changes. |

## References

### Official Documentation

[^1]: [Use custom instructions in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-instructions).
[^2]: [Support for different types of custom instructions](https://docs.github.com/en/copilot/reference/custom-instructions-support).
[^3]: [Use prompt files in VS Code](https://code.visualstudio.com/docs/agent-customization/prompt-files).
[^4]: [Use Agent Skills in VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills).
[^5]: [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents).
[^6]: [VS Code February 2026 release notes: Agent Debug panel](https://code.visualstudio.com/updates/v1_110).
[^7]: [VS Code 1.148 release notes](https://code.visualstudio.com/updates/v1_148).
