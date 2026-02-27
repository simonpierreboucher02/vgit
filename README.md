<p align="center">
  <img src="https://img.shields.io/badge/vgit-AI%20Code%20Generator-7c3aed?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBvbHlsaW5lIHBvaW50cz0iMTYgMTggMjIgMTIgMTYgNiI+PC9wb2x5bGluZT48cG9seWxpbmUgcG9pbnRzPSI4IDYgMiAxMiA4IDE4Ij48L3BvbHlsaW5lPjxsaW5lIHgxPSIxMiIgeTE9IjIiIHgyPSIxMiIgeTI9IjIyIj48L2xpbmU+PC9zdmc+" alt="vgit" />
</p>

<h1 align="center">vgit</h1>
<h3 align="center">AI-Powered Code Generation Platform</h3>

<p align="center">
  <em>Describe any project in natural language. Watch it come to life.</em>
</p>

<br/>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/node-%3E%3D18.0.0-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/AI-Claude%20Sonnet%204.6-d4a574?style=flat-square&logo=anthropic&logoColor=white" alt="Claude" />
  <img src="https://img.shields.io/badge/Express-4.21-000000?style=flat-square&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/SQLite-Drizzle%20ORM-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/shadcn%2Fui-Components-000000?style=flat-square" alt="shadcn/ui" />
  <img src="https://img.shields.io/badge/Framer%20Motion-Animations-FF0050?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

<br/>

<p align="center">
  <img src="https://img.shields.io/badge/files-69-informational?style=flat-square" alt="Files" />
  <img src="https://img.shields.io/badge/lines%20of%20code-~5000-informational?style=flat-square" alt="Lines" />
  <img src="https://img.shields.io/badge/AI%20Tools-12-blueviolet?style=flat-square" alt="Tools" />
  <img src="https://img.shields.io/badge/SSE%20Events-11-orange?style=flat-square" alt="SSE Events" />
  <img src="https://img.shields.io/badge/DB%20Tables-6-blue?style=flat-square" alt="DB Tables" />
  <img src="https://img.shields.io/badge/API%20Endpoints-14-green?style=flat-square" alt="Endpoints" />
</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [12 AI Tools](#12-ai-tools)
- [SSE Streaming Events](#sse-streaming-events)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [UI Layout](#ui-layout)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Security](#security)
- [Authors](#authors)
- [License](#license)

---

## Overview

**vgit** is a full-stack AI code generation platform powered by **Claude Sonnet 4.6**. Users describe a project in natural language — a React app, a Python API, a CLI tool — and vgit's AI agent autonomously generates the complete project: file structure, source code, configuration, dependency installation, and build verification.

Everything happens in real-time via **Server-Sent Events (SSE)** streaming. You watch files appear in the tree, code populate the editor, and terminal commands execute live.

```
         ┌─────────────┐
         │  User Prompt │
         └──────┬───────┘
                │
         ┌──────▼───────┐
         │  Claude API  │  ← SSE Streaming
         │  (Sonnet 4.6)│
         └──────┬───────┘
                │
    ┌───────────┼───────────┐
    │           │           │
┌───▼──┐  ┌────▼───┐  ┌────▼────┐
│ Files │  │Terminal│  │  Web    │
│ System│  │ Shell  │  │ Search  │
└───────┘  └────────┘  └─────────┘
    │           │           │
    └───────────┼───────────┘
                │
         ┌──────▼───────┐
         │  Complete    │
         │  Project     │  → ZIP Download
         └──────────────┘
```

---

## Features

| Feature | Description |
|:--------|:-----------|
| **Natural Language Input** | Describe any project in plain English/French and watch it materialize |
| **Multi-Language Support** | TypeScript, JavaScript, Python, R, Go, Rust, Java, Ruby, HTML/CSS, and more |
| **Complete Project Generation** | Full file trees with config, source, tests, and documentation |
| **Real-Time Streaming** | SSE-powered live updates — see files created and commands executed instantly |
| **Auto Dependency Install** | Runs `npm install`, `pip install`, `cargo build` etc. automatically |
| **Syntax-Highlighted Preview** | In-browser code editor with tabs, line numbers, and 30+ language support |
| **Interactive File Tree** | Collapsible tree sidebar with color-coded file type icons |
| **Terminal Output** | Live terminal panel showing command execution, stdout/stderr |
| **Web Search Integration** | Tavily-powered search for latest docs and best practices |
| **ZIP Export** | Download complete projects as ZIP archives |
| **Token Auth** | Simple `vgit-XXXXXXXX` token authentication with 30-day cookie sessions |
| **Dark/Light Theme** | Full theme system with instant toggle |
| **Responsive Animations** | Framer Motion throughout — prompt bar, suggestions, agent badges |
| **Project Management** | List, view, browse, and download all generated projects |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (React 18)                       │
│                                                                 │
│  ┌──────────┐  ┌──────────────┐  ┌────────────┐  ┌──────────┐ │
│  │ File Tree │  │  Chat Panel  │  │ Code Editor│  │ Terminal  │ │
│  │ Sidebar   │  │  + Streaming │  │ + Tabs     │  │ Output   │ │
│  └──────────┘  └──────────────┘  └────────────┘  └──────────┘ │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Prompt Bar (Framer Motion)                    │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │ SSE + REST
┌────────────────────────────▼────────────────────────────────────┐
│                        SERVER (Express.js)                       │
│                                                                  │
│  ┌────────────┐  ┌──────────────────────────────────────────┐   │
│  │ Auth Routes │  │           Claude Service                  │   │
│  │ Project API │  │  ┌─────────────┐  ┌──────────────────┐  │   │
│  │ Session API │  │  │ 12 AI Tools │  │ Token Management │  │   │
│  │ Admin API   │  │  └─────────────┘  └──────────────────┘  │   │
│  └────────────┘  └──────────────────────────────────────────┘   │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │ Filesystem   │  │   Terminal   │  │   Tavily (Web)       │  │
│  │ Service      │  │   Service    │  │   Service             │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │               SQLite + Drizzle ORM                        │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer | Technology | Version |
|:------|:-----------|:--------|
| **Frontend** | React + TypeScript | 18.3 + 5.7 |
| **Build Tool** | Vite | 6.0 |
| **UI Framework** | Tailwind CSS | 3.4 |
| **UI Components** | shadcn/ui (Radix primitives) | Latest |
| **Animations** | Framer Motion | 11.15 |
| **Routing** | Wouter | 3.5 |
| **State / Data** | TanStack React Query | 5.62 |
| **Backend** | Express.js + TypeScript | 4.21 |
| **AI Model** | Claude Sonnet 4.6 (Anthropic) | Latest |
| **Database** | SQLite (dev) / PostgreSQL (prod) | — |
| **ORM** | Drizzle ORM | 0.38 |
| **Code Highlighting** | react-syntax-highlighter (Prism) | 15.6 |
| **Markdown** | react-markdown + remark-gfm | 9.0 |
| **Icons** | Lucide React | 0.468 |
| **Archive** | Archiver | 7.0 |
| **Web Search** | Tavily API | — |

---

## Project Structure

```
vgit/
├── client/                          # Frontend React App
│   ├── index.html                   # HTML entry point
│   └── src/
│       ├── main.tsx                 # React root + providers
│       ├── App.tsx                  # Router (Wouter)
│       ├── index.css                # Tailwind + CSS variables
│       ├── lib/
│       │   ├── utils.ts             # cn(), formatBytes, getLanguage
│       │   ├── queryClient.ts       # TanStack Query + apiRequest
│       │   └── config.ts            # App constants, suggestion chips
│       ├── hooks/
│       │   ├── use-chat.ts          # SSE chat hook (messages, streaming, tools)
│       │   ├── use-toast.ts         # Toast notification system
│       │   └── use-mobile.ts        # Responsive breakpoint hook
│       ├── components/
│       │   ├── ui/                  # ~15 shadcn/ui primitives
│       │   │   ├── button.tsx
│       │   │   ├── input.tsx
│       │   │   ├── card.tsx
│       │   │   ├── badge.tsx
│       │   │   ├── tabs.tsx
│       │   │   ├── dialog.tsx
│       │   │   ├── dropdown-menu.tsx
│       │   │   ├── scroll-area.tsx
│       │   │   ├── separator.tsx
│       │   │   ├── tooltip.tsx
│       │   │   ├── progress.tsx
│       │   │   ├── avatar.tsx
│       │   │   ├── label.tsx
│       │   │   ├── textarea.tsx
│       │   │   ├── switch.tsx
│       │   │   └── toaster.tsx
│       │   ├── theme/
│       │   │   ├── provider.tsx      # ThemeProvider (dark/light/system)
│       │   │   └── toggle.tsx        # Theme toggle button
│       │   ├── layout/
│       │   │   ├── header.tsx        # Navigation header
│       │   │   └── footer.tsx        # Footer bar
│       │   └── feedback/
│       │       ├── error-boundary.tsx # React error boundary
│       │       └── error-state.tsx   # Error display component
│       ├── features/
│       │   ├── chat/
│       │   │   ├── prompt-bar.tsx         # Input + suggestions + animations
│       │   │   ├── empty-state.tsx        # Welcome screen
│       │   │   ├── streaming-answer.tsx   # Markdown + code blocks renderer
│       │   │   ├── agent-steps.tsx        # Tool execution badges
│       │   │   └── conversation-history.tsx
│       │   ├── code-preview/
│       │   │   ├── code-editor.tsx        # Syntax-highlighted viewer
│       │   │   └── file-tabs.tsx          # Tab bar for open files
│       │   ├── project-tree/
│       │   │   ├── file-tree.tsx          # Recursive file tree
│       │   │   ├── file-tree-item.tsx     # Individual tree node
│       │   │   └── project-stats.tsx      # File/dir/size counters
│       │   ├── terminal/
│       │   │   └── terminal-output.tsx    # Collapsible terminal panel
│       │   └── export/
│       │       └── download-button.tsx    # ZIP download button
│       └── pages/
│           ├── home.tsx              # Main IDE-like interface
│           ├── projects.tsx          # Project listing grid
│           ├── project-detail.tsx    # Single project browser
│           ├── auth.tsx              # Login / Signup
│           ├── documentation.tsx     # Help & features
│           └── not-found.tsx         # 404 page
│
├── server/                           # Backend Express App
│   ├── index.ts                      # Server entry + middleware
│   ├── routes.ts                     # SSE /api/chat + REST endpoints
│   ├── db.ts                         # SQLite + Drizzle setup
│   ├── storage.ts                    # Data access layer (CRUD)
│   ├── vite.ts                       # Vite dev middleware / prod static
│   ├── vgit-handlers.ts             # Tool call dispatcher
│   ├── routes/
│   │   ├── auth.ts                   # Token auth (signup/login/me/logout)
│   │   ├── sessions.ts              # Conversation sessions
│   │   ├── projects.ts              # Project CRUD + tree + download
│   │   └── admin.ts                 # Request logs
│   ├── services/
│   │   ├── claudeService.ts         # Anthropic API + SSE streaming loop
│   │   ├── claude/
│   │   │   ├── toolDefinitions.ts   # 12 AI tool schemas + system prompt
│   │   │   └── tokenManagement.ts   # Usage tracking + cost calculation
│   │   ├── filesystemService.ts     # File operations (sandboxed)
│   │   ├── terminalService.ts       # Shell execution (sandboxed)
│   │   ├── projectService.ts        # Project management + ZIP
│   │   └── tavilyService.ts         # Web search + URL scraping
│   └── utils/
│       └── logger.ts                # Colored console logger
│
├── shared/
│   └── schema-sqlite.ts             # Drizzle schema (6 tables)
│
├── projects/                         # Generated projects (runtime)
├── data/                             # SQLite database (runtime)
│
├── package.json
├── tsconfig.json
├── tsconfig.server.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── drizzle.config.ts
├── components.json
├── .env
├── .env.example
├── .gitignore
└── .prettierrc
```

---

## 12 AI Tools

The Claude agent has access to 12 specialized tools for building complete projects:

| # | Tool | Description | Category |
|:-:|:-----|:-----------|:---------|
| 1 | `create_directory` | Create directories with recursive parent creation | Filesystem |
| 2 | `write_file` | Write content to files, auto-creates parent dirs | Filesystem |
| 3 | `read_file` | Read file contents within the project | Filesystem |
| 4 | `delete_file` | Remove a file from the project | Filesystem |
| 5 | `list_directory` | List all entries in a directory | Filesystem |
| 6 | `create_project_structure` | Batch-create entire file trees in one call | Filesystem |
| 7 | `run_terminal_command` | Execute shell commands (`npm install`, `pip`, `cargo`, etc.) | Terminal |
| 8 | `search_web` | Search the web via Tavily for docs and tutorials | Web |
| 9 | `scrape_url` | Fetch and extract text content from a URL | Web |
| 10 | `move_file` | Move or rename files within the project | Filesystem |
| 11 | `zip_project` | Create a ZIP archive for download | Export |
| 12 | `search_code` | Regex search across all project files | Search |

### Tool Execution Flow

```
User Prompt
    │
    ▼
Claude API (streaming)
    │
    ├─► text delta ──────────► SSE "text" event ──► Chat UI
    │
    ├─► tool_use block ─────► SSE "tool_start" ──► Agent Step Badge (spinning)
    │       │
    │       ▼
    │   vgit-handlers.ts
    │       │
    │       ├─► filesystemService  ──► SSE "file_created" / "directory_created"
    │       ├─► terminalService    ──► SSE "terminal_output"
    │       ├─► tavilyService      ──► (results fed back to Claude)
    │       └─► projectService     ──► SSE "project_structure"
    │       │
    │       ▼
    │   SSE "tool_complete" ──► Agent Step Badge (✓ or ✗)
    │
    └─► (loop continues until Claude finishes)
         │
         ▼
    SSE "done" { inputTokens, outputTokens }
```

---

## SSE Streaming Events

| Event | Payload | Description |
|:------|:--------|:-----------|
| `session_info` | `{ sessionId, projectId, projectDir }` | Sent once at start with IDs |
| `text` | `{ content }` | Streamed text delta from Claude |
| `tool_start` | `{ toolId, name }` | Tool execution begins |
| `tool_complete` | `{ toolId, name, success, data }` | Tool execution finished |
| `file_created` | `{ path, language }` | New file written to disk |
| `file_updated` | `{ path, language }` | Existing file modified |
| `directory_created` | `{ path }` | New directory created |
| `terminal_output` | `{ command, stdout, stderr, exitCode, durationMs }` | Shell command result |
| `project_structure` | `{ files: string[] }` | Full project file tree update |
| `error` | `{ message }` | Error during processing |
| `done` | `{ inputTokens, outputTokens }` | Stream complete with token usage |

---

## Database Schema

6 tables managed by **Drizzle ORM** on SQLite:

```sql
┌──────────────────────┐     ┌──────────────────────────┐
│        users          │     │        projects           │
├──────────────────────┤     ├──────────────────────────┤
│ id          INTEGER  │◄────│ user_id     INTEGER FK   │
│ token       TEXT UQ  │     │ id          INTEGER PK   │
│ display_name TEXT    │     │ name        TEXT          │
│ email       TEXT     │     │ description TEXT          │
│ created_at  TEXT     │     │ language    TEXT          │
│ last_login_at TEXT   │     │ framework   TEXT          │
└──────────────────────┘     │ root_path   TEXT          │
                              │ status      TEXT          │
                              │ created_at  TEXT          │
                              │ updated_at  TEXT          │
                              └──────────┬───────────────┘
                                         │
           ┌─────────────────────────────┤
           │                             │
┌──────────▼──────────┐     ┌────────────▼─────────────┐
│   project_files      │     │  conversation_sessions    │
├─────────────────────┤     ├──────────────────────────┤
│ id         INTEGER  │     │ id              INTEGER  │
│ project_id INTEGER  │     │ user_id         INTEGER  │
│ file_path  TEXT     │     │ project_id      INTEGER  │
│ language   TEXT     │     │ title           TEXT     │
│ size       INTEGER  │     │ total_input_tokens  INT  │
│ created_at TEXT     │     │ total_output_tokens INT  │
│ updated_at TEXT     │     │ estimated_cost  REAL     │
└─────────────────────┘     │ created_at      TEXT     │
                             │ updated_at      TEXT     │
                             └──────────┬───────────────┘
                                        │
                             ┌──────────▼───────────────┐
                             │       messages            │
                             ├──────────────────────────┤
                             │ id         INTEGER       │
                             │ session_id INTEGER FK    │
                             │ role       TEXT          │
                             │ content    TEXT          │
                             │ tool_calls TEXT          │
                             │ created_at TEXT          │
                             └──────────────────────────┘

┌──────────────────────────┐
│      request_logs         │
├──────────────────────────┤
│ id            INTEGER    │
│ user_id       INTEGER    │
│ session_id    INTEGER    │
│ endpoint      TEXT       │
│ method        TEXT       │
│ input_tokens  INTEGER    │
│ output_tokens INTEGER    │
│ duration_ms   INTEGER    │
│ status_code   INTEGER    │
│ created_at    TEXT       │
└──────────────────────────┘
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|:-------|:---------|:-----------|
| `POST` | `/api/auth/signup` | Create account, returns `vgit-XXXXXXXX` token |
| `POST` | `/api/auth/login` | Login with token |
| `GET` | `/api/auth/me` | Get current user from cookie |
| `POST` | `/api/auth/logout` | Clear session cookie |

### Chat (SSE Streaming)

| Method | Endpoint | Description |
|:-------|:---------|:-----------|
| `POST` | `/api/chat` | Send prompt, receive SSE stream of events |

**Request body:**
```json
{
  "message": "Create a React dashboard with charts",
  "projectId": null,
  "sessionId": null,
  "projectName": "My Dashboard"
}
```

### Projects

| Method | Endpoint | Description |
|:-------|:---------|:-----------|
| `GET` | `/api/projects` | List user's projects |
| `GET` | `/api/projects/:id` | Get project details + stats |
| `GET` | `/api/projects/:id/tree` | Get project file tree |
| `GET` | `/api/projects/:id/file?path=...` | Read a specific file |
| `GET` | `/api/projects/:id/download` | Download project as ZIP |
| `DELETE` | `/api/projects/:id` | Delete a project |

### Sessions & Admin

| Method | Endpoint | Description |
|:-------|:---------|:-----------|
| `GET` | `/api/sessions` | List conversation sessions |
| `GET` | `/api/sessions/:id/messages` | Get session messages |
| `GET` | `/api/admin/logs` | Get request logs |

---

## UI Layout

```
┌──────────────────────────────────────────────────────────────────┐
│  ⬡ vgit          Generator │ Projects │ Docs      🌙  Login     │
├──────────┬───────────────────────────────────────────────────────┤
│          │                                                       │
│  PROJECT │   💬 Chat + Streaming Response                        │
│  FILES   │                                                       │
│          │   ┌─────────────────────────────────────────────┐     │
│  📁 src/ │   │ ✅ write_file  ✅ create_directory           │     │
│    📄 app│   │ ⏳ run_terminal_command                      │     │
│    📄 idx│   └─────────────────────────────────────────────┘     │
│  📁 pub/ │                                                       │
│  📄 pkg  │   I'll create a React dashboard with Chart.js...     │
│          │   ```tsx                                               │
│          │   export function Dashboard() { ... }                 │
│          │   ```                                                  │
│          ├───────────────────────────────────────────────────────┤
│          │   📋 Code Preview                                     │
│ ─────────│   [app.tsx] [index.html] [package.json]               │
│ 📄 12    │   1 │ import React from 'react';                      │
│ 📁 4     │   2 │ import { Chart } from 'chart.js';               │
│          │   3 │ ...                                              │
│          ├───────────────────────────────────────────────────────┤
│          │   🖥 Terminal                                          │
│          │   $ npm install ✓                                     │
│          │   added 142 packages in 8s                             │
├──────────┴───────────────────────────────────────────────────────┤
│  ✨ Describe the project you want to build...            [ ➤ ]   │
│                                                                   │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐  │
│  │ React dashboard  │ │ Python Flask API │ │ CLI in TypeScript │  │
│  └──────────────────┘ └──────────────────┘ └──────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Anthropic API Key** ([console.anthropic.com](https://console.anthropic.com))

### Installation

```bash
# Clone the repository
git clone https://github.com/spboucher/vgit.git
cd vgit

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
```

### Running

```bash
# Development (Vite + Express hot reload)
npm run dev

# Production build
npm run build
npm start
```

The app will be available at **http://localhost:5002** (or the PORT set in `.env`).

### First Use

1. Open `http://localhost:5002`
2. (Optional) Create an account on `/auth`
3. Type a prompt like: *"Create a React dashboard with charts and a dark theme"*
4. Watch the AI agent build your project in real-time
5. Browse files in the tree, preview code, check terminal output
6. Download the complete project as ZIP

---

## Configuration

### Environment Variables

| Variable | Required | Description |
|:---------|:---------|:-----------|
| `ANTHROPIC_API_KEY` | **Yes** | Anthropic API key (`sk-ant-...`) |
| `TAVILY_API_KEY` | No | Tavily search API key for web search tool |
| `FIRECRAWL_API_KEY` | No | Firecrawl API key |
| `EXA_API_KEY` | No | Exa search API key |
| `PORT` | No | Server port (default: `5002`) |
| `NODE_ENV` | No | `development` or `production` |
| `SESSION_SECRET` | No | Cookie signing secret |

### Model Configuration

The AI model can be changed in `server/services/claudeService.ts`:

```typescript
const stream = await client.messages.create({
  model: "claude-sonnet-4-6",  // or "claude-opus-4-6", "claude-haiku-4-5"
  max_tokens: 16384,
  // ...
});
```

| Model | Speed | Intelligence | Cost |
|:------|:------|:------------|:-----|
| `claude-haiku-4-5` | Fastest | Good | $1 / $5 per MTok |
| `claude-sonnet-4-6` | Fast | Great | $3 / $15 per MTok |
| `claude-opus-4-6` | Moderate | Best | $5 / $25 per MTok |

---

## Security

### Sandboxed Terminal

- All commands execute within the project directory only
- **60-second timeout** (configurable up to 120s)
- **Command blocklist**: `rm -rf /`, `mkfs`, `dd`, `shutdown`, `reboot`, etc.
- stdout/stderr output capped at 50KB

### Path Traversal Protection

- All file operations validate paths stay within the project root
- `path.resolve()` + prefix check prevents `../` attacks

### Token Authentication

- Format: `vgit-XXXXXXXX` (nanoid)
- Stored in **httpOnly cookies** (30-day expiry)
- `sameSite: lax` CSRF protection

---

## Authors

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Simon-Pierre Boucher</strong><br/>
      <em>Creator & Developer</em><br/><br/>
      <a href="mailto:spbou4@protonmail.com">spbou4@protonmail.com</a><br/>
      <a href="https://www.spboucher.ai">www.spboucher.ai</a>
    </td>
    <td align="center" width="50%">
      <strong>Claude Opus 4.6</strong><br/>
      <em>AI Co-Author</em><br/><br/>
      Built by <a href="https://www.anthropic.com">Anthropic</a><br/>
      <a href="https://claude.ai">claude.ai</a>
    </td>
  </tr>
</table>

---

## License

MIT License

Copyright (c) 2026 Simon-Pierre Boucher

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

<p align="center">
  <sub>Built with AI-powered code generation by <strong>vgit</strong> itself.</sub><br/>
  <sub>Powered by <a href="https://www.anthropic.com">Claude Sonnet 4.6</a> | 69 files | ~5,000 lines of code</sub>
</p>
