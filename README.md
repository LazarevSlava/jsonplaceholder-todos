# JSONPlaceholder TODOs — Home Assignment

A small React + TypeScript application implementing:

-   User list (JSONPlaceholder)
-   TODO list per user
-   "Hide completed" filter
-   Persisted UI state (selected user + filter)
-   Zustand for state management
-   Custom hooks for all business logic
-   React Router v6.4+ (`createBrowserRouter`)
-   CSS Modules for styling
-   Error, loading and empty states
-   One test using Jest + React Testing Library

---

## 🧩 Project Structure

```
src/
  api/
    users.ts
    todos.ts

  components/
    UserCard/
      UserCard.tsx
      UserCard.module.css

    Todo/
      Todo.tsx
      Todo.module.css
      styles.ts
      useTodo.ts
      Todo.test.tsx

  hooks/
    useUsers.ts
    useUserSelection.ts

  store/
    userSelection.ts

  pages/
    Home/
      index.tsx
      Home.module.css
    NotFound/
      index.tsx
      NotFound.module.css
    Error/
      index.tsx
      Error.module.css

  config/
    routes/
      index.ts
```

---

## 🚀 Running the App

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Run tests

```bash
npm run test
```

---

## 🔧 Technologies Used

-   React + TypeScript
-   Zustand for global state
-   React Router v6.4+ (`createBrowserRouter`)
-   Custom hooks for all business logic
-   JSONPlaceholder API
-   CSS Modules
-   Jest + React Testing Library

### Requirements

-   Node.js 18+
-   NPM 9+

> ⚠️ Note: React Router v7 may show a harmless dev-only warning related to `HydrateFallback`.  
> The app uses regular client-side rendering and is not affected.

---

## 💡 Implemented Features

-   Fetch and display users as cards
-   Highlight selected user on click
-   Fetch and display TODOs for selected user
-   “Hide completed” filter with reset on user change
-   Persist selected user and filter via `sessionStorage`
-   Proper loading, error and empty states
-   Routing:
    -   `/` — Home
    -   `/error` — Error fallback
    -   `*` — Not Found
-   Jest + RTL test covering filtering logic in the TODO list

---

## ✔️ Status

**All assignment requirements have been fully implemented.**
