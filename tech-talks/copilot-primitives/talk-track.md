---
status: active
updated: 2026-12-14
section: "Choose and Configure"
---

# Copilot Configuration Primitives — Talk Track

**Audience:** Technical developer managers, team leads, and developers

**Duration:** 31 minutes of content and demo, plus 4 minutes for transitions or demo recovery; 35 minutes maximum

**Core question:** How can a team share and verify Copilot guidance for a recurring repository task?

The [slide deck](../../slides/tech-talks/copilot-primitives.md) follows one checkout-test task through four independent configuration choices. The team owns its guidance, a reviewer decides whether to accept a change, and the manager sets the pilot's scope and recovery path.

## Presenter preparation

- Open [`examples/team-pilot/`](examples/team-pilot/) as the workspace folder in VS Code. Have a terminal at that folder with Node.js available. The example has no package dependencies.
- Have the instruction, prompt, skill, and agent files ready to open. The [README](README.md) contains their paths and the supporting references.
- The Node checks on slide 14 have been run locally. Copilot instruction delivery, skill activation, and a blocked agent write have **not** been observed for this talk. Treat the inspection steps as things to try in the audience's environment, not recorded results.
- If time is tight or the client is unavailable, show the configuration and run the independent Node checks; use the four-minute buffer for transitions or recovery.

## Slide-by-slide speaker cues

### Slide 1 — Title (1 min)

**Objective:** Frame a practical decision for people who lead and support development teams.

**Say:** “Today we will use one checkout-test task to make four Copilot configuration choices concrete. The goal is to help a team decide where guidance belongs, who maintains it, and what evidence makes a proposed change acceptable.”

“We have 35 minutes, including the demonstration and recovery time. You can apply any one of these choices on its own.”

### Slide 2 — Core Question (1 min)

**Objective:** Introduce the actors and separate guidance from acceptance.

**Say:** “Our checkout team wants consistent tests for the total calculation. The team maintains the conventions and the check. The technical manager names the owner, reviewer, and pilot boundary. The reviewer examines evidence and decides whether to accept a change.”

“We will distinguish four questions: was guidance delivered, did a command execute, what did its check validate, and who approved the result? Each answer needs its own evidence.”

### Slide 3 — Table of Contents (1 min)

**Objective:** Preview the same task across the four choices.

**Say:** “We will start with instructions for shared context, then a prompt a teammate explicitly selects, a skill that packages a workflow, and an agent configured for a planning role. The checkout task stays the same so we can compare the selection and ownership decisions.”

**Show:** The `examples/team-pilot` workspace. Point out that the next slides refer to actual files in this folder.

### Slide 4 — Instructions (1 min)

**Objective:** Introduce repository and path-specific guidance.

**Say:** “Instructions give Copilot shared context for eligible requests. Here the checkout team can document a general convention for the repository and a more specific convention for test files.”

“Eligibility depends on the client, workspace, settings, and task. We will inspect what the chosen client actually supplies rather than assume every interaction sees every file.”

### Slide 5 — Four Independent Choices (2 min)

**Objective:** Give managers a selection model rather than a maturity ladder.

**Say:** “Choose based on how guidance should be selected and what the team needs it to do. Instructions supply eligible context. A prompt is a reusable request a person starts. A skill packages a workflow that may be discovered for a relevant task or explicitly invoked. A custom agent configures a role and its available tools.”

“These are complementary, independent options. A team does not need to turn an instruction into a prompt, then a skill, then an agent. For a one-off detail, putting it directly in the request may be enough.”

**Ask:** “Which of these would help a teammate repeat your team's most common test-review task?” Invite one brief example and move on.

### Slide 6 — Scope Checkout Guidance (1.5 min)

**Objective:** Show a path selector and distinguish an instruction file from an agent definition.

**Show:** `.github/instructions/tests.instructions.md` in the pilot.

**Say:** “The `applyTo` pattern identifies the test files this guidance is intended to match. For `tests/cart.test.cjs`, the team asks for observable test names and money represented as integer cents. The repository-level `.github/copilot-instructions.md` supplies the broader task and baseline check.”

“`AGENTS.md` is another instruction format on supported harnesses, with its own discovery rules. It guides an existing agent; it is not the custom-agent definition we will see later.”

### Slide 7 — Inspect Instruction Delivery (1.5 min)

**Objective:** Show how a team can investigate whether guidance reached a request.

**Say:** “With this pilot open in a supporting VS Code session, ask Copilot to assess `tests/cart.test.cjs`. Look for applicable instruction files in References or Agent Debug where available.”

“This is an inspection to perform, not a result we have recorded. A visible reference supports a delivery claim; it does not prove that the response followed the instruction. Run the check and review the proposed diff separately. If a reference is missing, check the workspace, client, settings, and path match before drawing a conclusion.”

### Slide 8 — Custom Prompts (1 min)

**Objective:** Introduce explicit selection of a repeatable task.

**Say:** “A prompt file is useful when a teammate wants to deliberately start the same assessment again. The checkout team can maintain the request next to its code, while the person invoking it supplies the occasion and decides what to do with the result.”

“The prompt is useful independently; it does not require the skill or agent we will discuss.”

### Slide 9 — Explicit Checkout Prompt (2 min)

**Objective:** Walk through the task, requested evidence, and permission boundary.

**Show:** `.github/prompts/assess-cart-tests.prompt.md`.

**Say:** “In a supporting VS Code Local session, a teammate can select `/assess-cart-tests`. The prompt names the implementation and test files, asks for a real baseline result when terminal execution is available and approved, and requests one useful test gap and a small proposed change.”

“Notice the authority boundary: a prompt can ask to run a command, but that text does not grant terminal permission or approve an edit. If the command did not run, the response should say so instead of inventing an outcome.”

### Slide 10 — Prompt Response and Review (1 min)

**Objective:** Separate a plausible proposal from an observed command result.

**Say:** “This response is illustrative, not a recorded Copilot session. It says the baseline was not run and proposes a test for a 100% discount. That boundary may be useful: the reviewer can check whether a full discount should produce a zero total.”

“The human checks the proposed assertion against the requirements, runs the baseline or inspects an actual tool result, and approves or rejects the proposed change. A convincing response by itself is not a test run.”

### Slide 11 — Skills (0.5 min)

**Objective:** Introduce an on-demand workflow and its optional resources.

**Say:** “A skill makes a task workflow available when relevant or when a person explicitly selects it. This pilot includes a Node script alongside `SKILL.md`; scripts are optional skill resources, and this one also works without Copilot.”

### Slide 12 — Skill Discovery and Invocation (1.5 min)

**Objective:** Explain the skill's description, workflow, and selection.

**Show:** `.github/skills/test-cart/SKILL.md`.

**Say:** “The name and description tell the client what the skill is for. Its steps ask Copilot to inspect the checkout implementation and tests, run the script if execution is approved, report the actual result, and request review.”

“On a supporting client, a teammate can explicitly invoke `/test-cart`; Copilot may also discover the skill for a relevant task. Automatic selection is model-dependent, so the file's presence alone is not evidence that it was loaded.”

### Slide 13 — Inspect Skill Activation (1 min)

**Objective:** Give the audience a way to check skill selection.

**Say:** “In the intended VS Code session, ask for a checkout test assessment or explicitly select `/test-cart`. Where the client exposes it, inspect the trace for skill loading and any tool activity. If the skill is absent, investigate discovery, settings, workspace, and the request.”

“We have not observed live skill activation here. The next slide demonstrates the script directly, which answers a different question: what does this local check do?”

### Slide 14 — Runnable Checkout Checks (2 min)

**Objective:** Demonstrate a passing baseline, a deliberate failure, and recovery.

**Run:** From the repository root, enter the pilot and run the baseline:

```sh
cd tech-talks/copilot-primitives/examples/team-pilot
node .github/skills/test-cart/scripts/run-checks.mjs
```

**Say:** “The recorded baseline has three passing checks and exit status 0. Those checks cover a percentage discount, a zero subtotal, and a rejected negative subtotal. They do not prove complete coverage.”

**Run:** Add the deliberately wrong expectation:

```sh
node .github/skills/test-cart/scripts/run-checks.mjs --known-failure
```

**Say:** “The recorded result is three passes and one failure, with exit status 1. The domain calculation is 800 cents: 20% off 1,000 cents. The fixture deliberately expects 700, so the assertion fails. The nonzero exit is the test runner reporting that failure; it is not a Copilot tool trace.”

**Recover:** Run the baseline command again without the flag. If the results differ, inspect the command, working directory, Node environment, and failure output before making a claim about the example.

### Slide 15 — Evidence and Skill Sources (1 min)

**Objective:** Give managers a reusable evidence checklist.

**Say:** “Keep four records distinct. A client reference or trace can show delivery. Tool output can show execution. The Node exit and assertions report what the check validated. A human review records acceptance. A passing test does not establish that a skill was loaded, and neither one is approval.”

“If considering a marketplace or MCP-supplied skill, inspect the provider, files, setup, permissions, and installation scope. Availability varies, and we have not tested an external skill in this pilot.”

### Slide 16 — Agents (1 min)

**Objective:** Introduce a distinct planning role and its intended tool selection.

**Say:** “Suppose the team wants a planning interaction before someone implements a change. A custom agent can describe that role and select tools for a supporting client. Here the planner is intended to inspect the code and suggest a test; a person retains the implementation decision.”

“The agent definition is configuration. Organizational permissions and approval controls remain separate.”

### Slide 17 — Cart Test Planner (2 min)

**Objective:** Read the real agent definition and identify the intended boundary.

**Show:** `.github/agents/cart-planner.agent.md`.

**Say:** “This definition names the Cart Test Planner, selects `read` and `search`, and asks it to identify a gap and propose a small test change. It gives the human the baseline command to run separately. No terminal or write tools are selected in this example.”

“To assess behavior in your environment, select the agent on the intended client and inspect the available tools and actual activity. The client and its tools determine how this configuration is interpreted; the file itself is not proof of enforcement.”

### Slide 18 — Planning and Authority (2 min)

**Objective:** Make the human decision and security limitation explicit.

**Say:** “The planner's intended job is to inspect and propose. The reviewer runs or inspects the actual test result, checks the assertion and diff, and approves, rejects, or escalates implementation. The manager should make that handoff clear before the pilot starts.”

“We have not observed a blocked write. Tool selection is an intended operating boundary, not a security sandbox. Client capabilities, extensions, and organizational controls determine actual authority. Inspect a real trace and use appropriate platform and repository controls before relying on a restriction.”

### Slide 19 — Operate the Team Pilot (2 min)

**Objective:** Translate the examples into an owned, recoverable team practice.

**Say:** “The checkout team owns the guidance and a designated reviewer approves changes. The manager defines which task and client are in scope. The team checks the selectors and actual tool activity, then runs the baseline and deliberate failure to establish the check's signals.”

“If a reference is missing, a test result is unexpected, or a tool boundary cannot be confirmed, pause and investigate. Revert drifting configuration, rerun the baseline, and escalate permission questions to the appropriate administrator. Record the owner and recovery path where the team can find them.”

### Slide 20 — Before and After (2 min)

**Objective:** Summarize the proposed operating improvement without inventing measured outcomes.

**Say:** “The proposed change is a more reviewable workflow: the team chooses a fitting shared artifact, makes selection visible, keeps evidence separate from approval, and names an owner who can revert the pilot.”

“The numbers describe only this local fixture: one checkout task, three passing baseline checks, and one deliberate failing assertion. They are not measurements of team productivity or proof that adopting a configuration improved outcomes.”

### Slide 21 — What You Can Do Today (2 min)

**Objective:** Transfer the decision to the audience's own repository.

**Say:** “Today, pick a recurring test task, an owner, a target client, and the files that matter. Inspect a reference if your client exposes one, or document the discovery gap. This week, try a prompt or skill, capture an actual check result, and review the proposed diff.”

“For a broader pilot, name a reviewer, inspect actual tool activity, document rollback, and escalate unclear permissions. For your own task, who may propose or execute, who approves, and what evidence would change that decision?”

### Slide 22 — References (0.5 min)

**Objective:** Point attendees to the sources and runnable example.

**Say:** “The linked VS Code documentation covers instructions, prompts, skills, and agents; the GitHub support matrix helps check the chosen Copilot surface. The talk README links the sources and the runnable `examples/team-pilot` folder. Check the current client documentation and settings before applying the pattern.”

### Slide 23 — Thank You (0.5 min)

**Objective:** Close on selection, proof, and ownership.

**Say:** “Choose the configuration that fits the task, inspect what actually happened, and name the person who owns and reviews the result. What task would your team pilot first, and who would approve it?”

Use any remaining time within the 35-minute limit for a brief response; carry longer design questions into the team's own review.
