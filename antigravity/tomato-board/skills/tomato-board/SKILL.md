---
name: tomato-board
description: Open and use Tomato Studio (Gitee Team/Tomato visual workbench) inside Antigravity for Kanban board, worktime calendar, weekly reporting, PR assistant, and team metrics.
---

# Tomato Studio

Use the `open_tomato_board` MCP tool (`tomato-board_board` server) when the user asks to open or browse the Gitee Team (Tomato) workbench inside Antigravity.

## Opening Specific Views

`open_tomato_board` accepts optional parameters (all optional; empty `{}` opens the default Kanban view):

- `tab`: `"board"` (事项看板) | `"worktime"` (任务日历与一键报工) | `"pr"` (PR 助手) | `"team"` (团队管理)
- `assignee`: `"currentUser()"` or a Tomato username
- `search`: keyword or item key filter for the Kanban board

## Handling Attached Items & PR Actions

- When the user attaches a Tomato item or sends a message from Tomato Studio, follow the item key, status, and instructions provided in the message context.
- For PR review, upgrade doc generation, or merge conflict resolution prompts sent from the PR Assistant tab, work in the referenced local repository path and present clear findings before making pushes or destructive git changes.
