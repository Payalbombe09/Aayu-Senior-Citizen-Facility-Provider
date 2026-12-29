# Aayu Team Rules

## Branch rules
- `main` is final stable code. Do not push directly to `main`.
- One issue = one branch.
- Branch names: `feature/medicine-apis`, `fix/login-error`, `docs/readme-update`.

## Daily flow
1. Create or pick an Issue.
2. Pull latest code: `git pull origin main`
3. Create branch: `git checkout -b feature/your-work`
4. Write code and test it.
5. Commit: `git add .` then `git commit -m "feat: short message"`
6. Push: `git push origin feature/your-work`
7. Open Pull Request on GitHub. Write `Closes #issue-number`.
8. Team member reviews and merges.

## Commit message examples
- `feat: add family profile page`
- `fix: correct logout method`
- `docs: update README setup steps`

## Safety rules
- Never push real passwords, JWT secrets, tokens, `.env`, database dumps with hashes.
- Never push `node_modules` or `target`.
- Backend password comes from environment variable `DB_PASSWORD`.
- JWT secret comes from environment variable `JWT_SECRET`.
