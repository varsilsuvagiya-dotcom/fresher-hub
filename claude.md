1. Project Overview

Fresher Hub is a web application for freshers, built using:

HTML5

CSS3 / Tailwind CSS

JavaScript

JSON Server for mock REST API

Keep the existing technology stack. Do not introduce a new framework.

2. How to Run the Project

Install dependencies:

npm install

Start Tailwind CSS:

npm run dev

Start the Tailwind & frontend:

npm run dev

Start JSON Server in a separate terminal:

npm run server

API base URL: http://localhost:3000

Do not use file:// to open the project.

3. Folder Structure

fresher-hub/
│
├── index.html
├── README.md
├── CLAUDE.md
├── package.json
│
|
│ └── db.json
│
|
│ └── style.css
│
├── team-direcotory/
│ └── team.js
│ └── team.html
│
├── events/
│ └── events.js
│ └── events.html
│
├── leave-request/
│ └── leave.js
│ └── leave.html
|
├── resources/
│ └── resources.js
│ └── resources.html
|
├── notice-board/
│ └── notice.js
│ └── notice.html
├
│
└── src/
├── input.css
└── output.css

Module responsibilities:

Team Directory: manages team members (/users API).

Events : manages events requests (/events API).

Follow the existing module organization. Do not move or rename files unnecessarily.

4. Coding Conventions

Naming

Variables and functions: camelCase

Constants: UPPER_SNAKE_CASE

CSS classes: use existing Tailwind conventions.

HTML files and folders: use lowercase with hyphens.

Git Branches

Never work directly on main.

Use feature/<description> for new features.

Use fix/<description> for bug fixes.

Example: feature/team-directory

Commit Messages

Use conventional commit prefixes:

feat: New feature

fix: Bug fix

style: Styling changes

refactor: Code improvements

docs: Documentation changes

test: Test additions

Example:

git commit -m "fix: correct team member deletion"

5. Important Rules

Do not install new npm packages without asking for permission.

Never change the existing db.json structure, keys or data format without approval.

Never commit directly to main.

Do not modify unrelated modules.

Reuse existing functions, styles and coding patterns.

Avoid unnecessary code changes or rewriting entire files.

Explain important changes after completing a task.

Check existing code before implementing a solution.

Do not commit or push changes unless explicitly requested.
