# node-secrets-dotenv

**Purpose:** Demonstrate a safer local-dev pattern by loading secrets from a non-committed `.env` file.

## Setup

```bash
npm install
cp .env   # edit .env with your values
npm start
# open http://127.0.0.1:3000
```

If `.env` is missing, the app will exit with a clear error message.

## Why `.env` is hidden

- The leading dot makes it a hidden file on Unix systems.
- `.env` is in `.gitignore`, so secrets are not committed.
