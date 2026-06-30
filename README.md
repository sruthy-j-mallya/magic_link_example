# Magic Link example

An [Inertia](https://inertiajs.com/) Rails + React app built as an example for a blog post that walks through adding magic link authentication.

Authentication is handled by [Devise](https://github.com/heartcombo/devise) together with [devise-passwordless](https://github.com/abevoelker/devise-passwordless), so users sign in by clicking a one-time link emailed to them instead of entering a password. In development, [letter_opener](https://github.com/ryanb/letter_opener) pops those emails open in the browser so you can follow the link without a real mail server.

## Tech stack

- **Ruby on Rails** 8.1 (Ruby 4.0.5)
- **Inertia.js** + **React** 19 (TypeScript)
- **Vite** for the frontend build (via `vite_rails`)
- **Tailwind CSS** 4
- **SQLite** for the database
- **Devise** + **devise-passwordless** for magic link auth

## Local setup

### Prerequisites

- Ruby 4.0.5 (see [.ruby-version](.ruby-version))
- Node.js (with `npm`)
- A Ruby version manager such as `rbenv`, `asdf`, or `mise` is recommended

### 1. Install dependencies

Clone the repo, then run the setup script. It installs Ruby gems and npm packages and prepares the database:

```bash
bin/setup
```

### 2. Run the app

```bash
bin/dev
```

This uses [Procfile.dev](Procfile.dev) to start both the Rails server and the Vite dev server. Once it's up, visit:

```
http://localhost:3100
```

### 3. Sign in with a magic link

1. Go to the sign-in page and enter an email address.
2. Submit the form — a magic link email is generated.
3. Because development uses `letter_opener`, the email opens automatically in a new browser tab.
4. Click the link in that email to complete sign in.

No real emails are sent in development; everything stays local.
