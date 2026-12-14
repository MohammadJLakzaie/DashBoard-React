# Problems & Weaknesses Found in DashBoard-React

This file is only a report. **Nothing in the project was changed.**

I read the code and listed every problem I found. For each one I say **where** it is and **why** it is a problem, in simple words.

Legend:

- 🔴 **High** – breaks something important (security or data loss)
- 🟡 **Medium** – wrong behavior or broken UI in some cases
- 🟢 **Low** – small issue, cleanup, or bad practice

---

## 1. 🔴 Login is not real (security problem)

**Where:** `src/Pages/Auth-page/Signin.tsx` (lines 9–32), `src/Components/ProtectedRoute.tsx`, `src/Components/Navbar.tsx`

**Why:**
- The email and password are written directly in the code (`admin@gmail.com` / `123456`).
- "Logged in" is only a `localStorage` value called `isLoggedIn`.
- Anyone can open the browser console and type `localStorage.setItem("isLoggedIn", "true")` to enter the app without a password.
- Logout just changes that value to `"false"`.

There is no server checking anything. This is fine for a demo, but it is **not real authentication**.

---

## 2. 🔴 Tasks are lost when the page is refreshed (no saving)

**Where:** `src/Components/TaskBoard.tsx` (the `useState` that holds `tasks`)

**Why:**
- Tasks live only in React state (memory).
- Nothing is saved to `localStorage`, a database, or an API.
- If the user refreshes the page, all tasks disappear.

The app looks like a real task manager, but it does not keep data.

---

## 3. 🟡 Sign-in / sign-up buttons can reload the page

**Where:** `src/Pages/Auth-page/Signin.tsx` (the "sign up" button, around line 107) and `src/Pages/Auth-page/Signup.tsx` (the submit button, around line 65)

**Why:**
- These buttons are inside a `<form>` but their `type` is not set to `"button"`.
- A button inside a form defaults to `type="submit"`.
- The form has `method="POST"` and no `onSubmit` that stops the default action.
- So clicking the button runs the `onClick` navigation **and** submits the form, which reloads the page.

---

## 4. 🟡 Form inputs have duplicate IDs and wrong names

**Where:** `src/Components/Inputs.tsx` (lines 27, 36–38)

**Why:**
- `htmlFor={type}` and `id={type}` use the input **type** as the ID.
- In `EditProfileModal.tsx` there are three `type="text"` inputs, so all three get `id="text"`.
- Clicking a label can focus the wrong field, and HTML IDs must be unique.
- `name="password"` is hard-coded for every input, even the name/email fields.
- `autoComplete="current-password"` is also hard-coded, even for the username field.

---

## 5. 🟡 Typo and invalid Tailwind class names (styles silently do nothing)

**Why:** Tailwind ignores class names it does not know. The UI then looks broken, with no error message.

| File | Wrong class | Correct class |
| --- | --- | --- |
| `src/Components/TaskCard.tsx` (line 12) | `bg-whit` | `bg-white` |
| `src/Components/TaskCard.tsx` (line 12) | `rounded-x` | `rounded-xl` |
| `src/Components/TaskColumn.tsx` (line 65) | `text-s` | `text-sm` |
| `src/Components/Navbar.tsx` (around line 48) | `text-black-600` | `text-black` or `text-slate-600` |
| `src/Components/EditProfileModal.tsx` (around line 52) | `width="width-auto"` | `width="w-auto"` |

Also missing custom classes:

- `shadow-card` (used in `Signin.tsx` and `Signup.tsx`) – not defined anywhere, so there is **no card shadow**.
- `transition-smooth` (used in `Inputs.tsx` and `TaskDetailsModal.tsx`) – not defined anywhere, so there is **no smooth transition**.

---

## 6. 🟡 The task board height is broken

**Where:** `src/Components/TaskBoard.tsx` (line 155)

```text
h-[calc(100vh-navbarHeight)]
```

**Why:**
- `navbarHeight` is not defined anywhere in the project.
- A CSS `calc()` needs spaces and a valid value, for example `calc(100vh - 3.5rem)`.
- The class is invalid, so the board gets the wrong height.
- The parent `<main>` in `src/Layout/Dashbord.tsx` has `overflow-hidden`, so the board can be cut off.

---

## 7. 🟢 Dashboard layout can overflow the screen

**Where:** `src/Layout/Dashbord.tsx` (lines 16–24) and `src/Components/Sidebar.tsx` (line 37)

**Why:**
- The navbar is `h-14` (3.5rem).
- The sidebar inside uses `h-screen` (100vh).
- Together they are taller than the screen, so the page gets a vertical scrollbar.
- The outer `<aside>` is `w-64` while the `Sidebar` inside is `w-56`, which is a confusing double width.

---

## 8. 🟢 The task modal open/close logic is strange

**Where:** `src/Components/TaskBoard.tsx` (`handleClose`, around lines 75–85)

**Why:**
- `handleClose` **toggles** the modal instead of always opening it.
- If the modal is already open and you click another card, it closes instead of showing the new card.
- There is also a leftover debug line: `console.log(t)`.

---

## 9. 🟢 The "edit" button is disabled until you type something

**Where:** `src/Components/TaskDetailsModal.tsx` (`active` state, lines 14 and 66)

**Why:**
- `active` starts as `true`, so the edit/save button is disabled.
- It only becomes enabled after the description text is changed.
- If you open a task and want to save it as-is, you cannot.
- The name `active` does not explain what it means.

---

## 10. 🟢 Profile update gives no feedback

**Where:** `src/Pages/Dashbord-page/Profile.tsx` and `src/Components/EditProfileModal.tsx`

**Why:**
- The `PATCH` response from the API is read but never used, so the saved result is not shown.
- There is an error message, but no success message.
- While loading, the profile image `src` can be empty, so a broken image icon may appear.
- Errors are printed with `console.log` instead of being handled cleanly.

---

## 11. 🟡 Some navigation is fake

**Where:** `src/Components/Navbar.tsx` and `src/Components/Sidebar.tsx`

**Why:**
- In the navbar, the items (`داشبورد`, `جریان داده`, `تحلیل ها`, `کاربران`) are buttons that only change a local `active` value. They do **not** navigate anywhere.
- The default `active` value is `"Dashboard"`, but the items are in Persian, so nothing is highlighted at first.
- In the sidebar, `NavItem` uses `<a href="#">`, which jumps to the top of the page when clicked.
- The sidebar items never show an active state.
- `About.tsx` and `DashBoard.tsx` exist but are not used in the routes.
- The navbar and sidebar both link to Home and Profile, which is duplicated navigation.

---

## 12. 🟢 Empty files, unused code, and naming mistakes

**Where:** several files

**Why:**
- `src/Pages/Dashbord-page/About.tsx` – tiny unused page.
- `src/Pages/Dashbord-page/DashBoard.tsx` – empty file.
- `src/Utils/utility.tsx` – empty file.
- `src/Hooks/UseAuthlogout.tsx` – empty file (logout logic actually lives in `Navbar.tsx`).
- `src/Types/User.ts` – defines a `User` type that is not used; `src/Types/Types.ts` also has an old commented-out `User` type.
- "Dashbord" is misspelled (should be "Dashboard") in folder and file names.
- `index.html` title and `package.json` name say `todolist-react`, but the repository is `DashBoard-React`. The names do not match.

---

## 13. 🟢 TypeScript types are weak

**Where:** `src/Types/Types.ts`

**Why:**
- Callbacks use the generic `Function` type, for example `onAddTask: Function`. This gives no help about what arguments the function takes.
- `UserTypes.age` is typed as `string`, but the API returns a number.
- `taskType.status` is typed as a general `string`. It should be limited to the real column values (`backlog`, `inProgress`, `pending`, `Done`) so mistakes are caught.

---

## 14. 🟡 `crypto.randomUUID()` can crash on plain HTTP

**Where:** `src/Components/TaskBoard.tsx` (initial tasks and `AddTask`)

**Why:**
- `crypto.randomUUID()` is only available in a "secure context" (HTTPS or `localhost`).
- If the app is deployed on a normal `http://` address, `crypto.randomUUID` can be `undefined`.
- Then the app can crash while loading or while adding a task.

---

## 15. 🟡 Deployment needs extra server configuration

**Where:** `src/router/AppRoutes.tsx` (uses `createBrowserRouter`)

**Why:**
- The app uses a browser router with real URLs like `/app/home`.
- On static hosts (GitHub Pages, Netlify, Vercel, etc.), opening `/app/home` directly can return a 404 unless the host is configured to send all requests to `index.html`.
- This is not a code bug, but it is easy to forget when deploying.

---

## 16. 🟢 No tests and no error boundary

**Why:**
- There is no test setup, so mistakes are only found manually.
- There is no React error boundary, so a render error can show a blank white screen.

---

## 17. 🟢 Build setup is unusual

**Where:** `vite.config.ts`

**Why:**
- It uses both `@vitejs/plugin-react` and `@rolldown/plugin-babel` with `reactCompilerPreset`.
- This can transform the code twice and make the build slower or harder to debug.
- It is worth checking that the build works and that React Compiler is really needed.

---

## 18. 🟢 Accessibility basics are missing

**Why:**
- Modals have no focus trap, no `Escape` to close, and no ARIA attributes.
- Some buttons use emoji as their only text (for example `🔍`, `📤`, `☰`).
- Inputs have duplicate IDs (see item 4).
- This makes the app harder to use with a keyboard or screen reader.

---

## 19. 🟢 Small code cleanliness issues

**Why:**
- `src/Pages/Dashbord-page/Home.tsx` has a double slash in an import: `"..//../Components/TaskBoard"`.
- Leftover `console.log` debug lines in `TaskBoard.tsx` and `Profile.tsx`.
- The `columns` array in `TaskBoard.tsx` is re-created on every render.
- `TaskColumn.tsx` has an old commented-out `key` line.
- Classes `task-column` and `drop-target-active` are used but never defined in CSS.
- `ErrorSuccess.tsx` always shows a red icon, even if it is used for a success message.

---

## Summary

| Severity | Count | Main problems |
| --- | --- | --- |
| 🔴 High | 2 | Fake authentication; tasks are not saved |
| 🟡 Medium | 6 | Form reloads, broken inputs, invalid CSS classes, broken board height, fake navigation, `crypto.randomUUID` on HTTP |
| 🟢 Low | 11 | Layout overflow, modal logic, dead files, weak types, no tests, small cleanups |

**The most important things to fix first:** real authentication, saving tasks, and the invalid CSS classes.
