# Smart School

A responsive learning and national examination revision platform built with React and the Next.js App Router. Learners can explore subject materials, search practice questions, take automatically marked quizzes, and review saved progress.

## Features

- Home page with clear paths to subjects, practice and quizzes.
- Responsive navigation, including a collapsible phone menu.
- Learning library with searchable subjects and dynamic subject pages.
- Two subjects with three learning topics and ten examination-style questions each.
- Searchable practice questions with subject and difficulty filters and immediate answer feedback.
- Ten-question quizzes with automatic marking and a correct-answer review.
- Browser-local registration and login forms with input validation.
- Dashboard with quiz history, average score and subject progress.
- Local storage for demo learner accounts and quiz results.

## Technologies

- Next.js App Router
- React and JavaScript
- Tailwind CSS
- Browser `localStorage`

## Application routes

- `/` — learning platform home page.
- `/subjects` — browse the subject library.
- `/subjects/[id]` — view a subject and its learning materials.
- `/practice` — search and answer practice questions.
- `/quiz` — take a quiz and review the result.
- `/dashboard` — review saved quiz history and progress.
- `/login` and `/register` — manage a browser-local demo account.

## Run locally

Use Node.js and npm, then run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To check production compilation, run `npm run build`.

This is a classroom learning project, not a production authentication system. Account records (including the demo password) are stored in the browser's local storage. Use a sample password only; do not enter a password used on another service. Clearing browser storage removes local accounts and results.

## Folder structure

```text
app/
  dashboard/page.js
  login/page.js
  practice/page.js
  quiz/page.js
  register/page.js
  subjects/
    [id]/page.js
    page.js
  layout.js
  page.js
components/
  Footer.js
  Navbar.js
  PlatformPages.js
data/
  school.js
lib/
  storage.js
```

The `app` folder defines routes. Shared interface components live in `components`, fixed subject and question content lives in `data`, and local-storage helpers live in `lib`.

## Local data

Subjects, topics and questions are included with the project. Learner accounts, the current demo login and quiz results are saved in the current browser using local storage; no server or database is required.
