---
title: "Mink Platform"
summary: "Automation flows in plain YAML — call HTTP, a shell, Python, Claude, a browser or a database — and a self-hosted server that runs them on a queue, on cron or from a webhook."
tags: ["Go", "CLI", "Self-hosted"]
repo: "https://github.com/nazarkhatsko/mink"
order: 1
image:
  src: "https://raw.githubusercontent.com/nazarkhatsko/mink/main/.github/readme/banner.svg"
  alt: "mink banner: automation flows in plain YAML"
---

**mink** is the engine: one Go binary that runs flows written in plain YAML. A flow is a file you keep next to your code: steps pass data to each other, and every driver, key and input is checked against its schema before the first request goes out. Flows take inputs and return outputs like functions, so one flow can call another or be imported as a module. It works well in CI with exit codes and JSON reports, and `mink skill install` teaches Claude Code or Codex to write and run flows themselves.

**den** is the server for those flows. Push a project, and den runs its flows on demand, on a cron schedule or from a webhook, streaming logs and keeping each run's files. One binary is the control plane, a worker and the client, so you can start on a laptop with SQLite and grow to remote workers and Postgres. Secrets are encrypted per project, tokens are scoped, and every run lives in its own isolated directory. den is in pre-release.
