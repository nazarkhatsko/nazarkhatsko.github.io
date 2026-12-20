---
title: "mink"
summary: "Automation flows in plain YAML — call HTTP, a shell, Python, Claude, a browser or a database, and check what came back. One Go binary."
tags: ["Go", "CLI"]
repo: "https://github.com/nazarkhatsko/mink"
order: 4
image:
  src: "https://raw.githubusercontent.com/nazarkhatsko/mink/main/.github/readme/banner.svg"
  alt: "mink banner: automation flows in plain YAML"
---

A flow is a YAML file you keep next to your code: steps pass data to each other, and every driver, key and input is checked against its schema before the first request goes out. Flows take inputs and return outputs like functions, so one flow can call another or be imported as a module. It works well in CI with exit codes and JSON reports, and `mink skill install` teaches Claude Code or Codex to write and run flows themselves.
