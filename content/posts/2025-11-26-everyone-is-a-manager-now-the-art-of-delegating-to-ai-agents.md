---
title: "Everyone is a manager now. How do you delegate to AI agents?"
date: "2025-11-26"
category: "Technology"
summary: "Four ways to delegate engineering work to AI agents, from sharing context across repositories to giving agents the tools to test their changes."
---

Last week, one line in [Google’s Antigravity promo video](https://youtu.be/SVCBA-pBgt0?si=e_EiskKEybW2Qgf2) stuck with me. “Everyone is a manager.” As agents take on more work, how much practice have we had in delegating it?

Managing people taught me a few things about delegation. I’ve been learning which of those lessons carry over to AI agents and where I still get pulled into micromanaging.

![AI Manager Concept](/images/posts/am1.png)

### Why developers struggle to delegate

Several engineers told me they ran into the same problem. After a few rounds of instructions, they’d take over and finish the task themselves.

Tools like Cursor, Claude and Antigravity can fix a bug or scaffold a project. The harder part is getting a change through every affected repository, checking the result and knowing when the work is complete.

Here are four changes that helped me hand off more of that work.

### 1. Give agents context across repositories

> **The problem.** A fix can span the frontend, backend and infrastructure. An agent working in one repository may miss a dependency in another.

**Try a shared workspace.** Group related repositories so the agent can search across them. Here’s a sample JSON configuration for Cursor and Antigravity.

```json
{
    "folders": [
        {
            "path": "frontend"
        },
        {
            "path": "backend"
        }
    ],
    "settings": {
        "editor.formatOnSave": true
    }
}
```

With the folders indexed together, the agent could trace dependencies and plan related changes across repositories before editing a file.

### 2. Write down how the team works

> **The problem.** People on the team know how to troubleshoot a failed deployment or run a particular test. An agent won’t know those steps if they only exist in someone’s head.

**Document recurring instructions.** Cursor and Antigravity support global and workspace rules. A few written steps can save you from explaining the same process every time.

Here’s an example of a global rule our team used.

```md
## Kubernetes Pod Operations 
- Use rancher cli to perform operations on k8s pods
- Resolve the required cluster & pod by using switch command in rancher cli
## Git Workflow
- Branch naming: Use JIRA ticket ID 
- PR title: `<JIRA-ID>: <short summary>`
- Base branch: Usually `develop`
```
![Rules and workflows](/images/posts/ag-rules.png)

Add workspace commands for starting the development server, running tests and troubleshooting. Try a new workflow in a fresh session to see which instructions are missing.

Past conversations are a good place to find instructions you keep repeating. Here’s a prompt for identifying which ones belong in a project and which apply more broadly.

```md
You are extracting reusable rules and command patterns from past chat transcripts.

INPUTS
- Repo name: {REPO_NAME}
- Repo path: {REPO_PATH}
- Chat transcript(s): {CHAT_PATHS or paste inline}

TASK
Extract and classify patterns from the chat(s):
- Global rules: kubectl workflows, package manager usage, CORS/proxy practices (repo-agnostic)
- Repo rules: routes/ports, vite config, build commands, nx mappings
- Command patterns: natural-language → parameterized shell (e.g., "exec into <pod-type>")
- Memories: dynamic facts (pod names, paths) - for Cursor memory, NOT rules

PROCESS
1. Identify repeated behaviors, operational commands, troubleshooting flows
2. Normalize: use placeholders (<pod-type>, <app>, <port>), prefer non-interactive flags
3. Deduplicate: collapse similar rules, replace literals with parameters
4. Validate: no conflicts, commands are runnable

OUTPUT (6 sections with code fences)
1) GLOBAL_RULES - cross-repo patterns (e.g., "exec into <pod-type>": kubectl get pods | grep <pod-type>)
2) REPO_RULES - {REPO_NAME}-specific config
3) REUSABLE_COMMAND_PATTERNS - grouped by type (exec, logs, port-forward, etc.)
4) MEMORIES - dynamic facts (pod names, paths, namespaces)
5) OPTIONAL_SYNC_SCRIPT - automation if needed
6) QUICK_TESTS - 2-3 NL commands to verify rules

STYLE
- Concise and imperative
- Use placeholders: <pod-type>, <app>, <port>
- Never hardcode volatile values in rules
```

### 3. Automate repeatable checks

> **The problem.** I used to remember why I’d written each part of a codebase a certain way. The volume of code agents can produce makes that much harder.

**Automate routine checks.** That leaves more time to review the decisions behind a change.

- **Version control.** Track changes in Git so you can review them and revert them when needed.
- **Ignore lists.** Document project exclusions in `.cursorignore` and maintain a list of commands the agent should avoid.
- **Code review.** Include automated reviews from tools such as CodeRabbit or BugBot in the CI checklist.
- **Pre-commit hooks.** Check code style, security, unit tests and coverage before committing changes. Here’s a sample configuration for a Python project.

```yaml
repos:
 # Code style and formatting
 - repo: https://github.com/astral-sh/ruff-pre-commit
   rev: v0.11.12
   hooks:
     - id: ruff  # Python linter
       args: ["--fix"]
     - id: ruff-format  # Python formatter

 # Basic file checks
 - repo: https://github.com/pre-commit/pre-commit-hooks
   rev: v4.5.0
   hooks:
     - id: check-yaml  # Validates YAML files
       args: [--allow-multiple-documents]
     - id: check-toml  # Validates TOML files
       additional_dependencies: [tomli]
     - id: check-case-conflict  # Checks for files with names that would conflict on case-insensitive filesystems
     - id: check-merge-conflict  # Checks for files that contain merge conflict strings
     - id: debug-statements  # Checks for debugger imports and py37+ breakpoint() calls
     - id: detect-private-key  # Detects the presence of private keys
     - id: end-of-file-fixer  # Makes sure files end in a newline and only a newline
     - id: mixed-line-ending  # Replaces or checks mixed line ending

 # Security checks
 - repo: https://github.com/PyCQA/bandit
   rev: 1.7.7
   hooks:
     - id: bandit
       args: ["-c", "pyproject.toml"]
       additional_dependencies: ["bandit[toml]"]


 # Local hooks
 - repo: local
   hooks:
     # Run main tests
     - id: pytest-main
       name: pytest (main tests)
       entry: uv run pytest
       language: python
       types: [python]
       pass_filenames: false
       additional_dependencies: ['pytest', 'pytest-xdist']
       args: ["-v", "--tb=short", "--maxfail=1", "tests/", "-n", "auto"]

     # Check dependency conflicts
     - id: uv-dependency-check-mvda
       name: Check dependency conflicts
       entry: uv pip check
       language: python
       files: ^(pyproject\.toml|uv\.lock)$
       pass_filenames: false
```

### 4. Give agents the tools to test their work

> **The problem.** When the test setup is complicated, developers often take over functional and integration testing. The agent never sees the failures it needs to fix.

**Give agents access to the test environment.** Limit browser, MCP and command-line permissions to what each task requires. An agent can then run a test, inspect a failure, make a correction and try again.

![MCP tools](/images/posts/ag-mcp.png)

### Before handing off a task

The most useful lesson I brought over from managing people was to make the expectations clear before the work starts.

These four questions are a useful starting point.

1. Can the agent see the repositories affected by the change?
2. Are the team’s rules and workflows written down?
3. Which checks will catch mistakes before the change is committed?
4. Can the agent run the tests and see the results?

I’m still learning how much to delegate. When I find myself repeating an instruction or taking over a test, that’s usually a clue about what to improve before the next handoff.
