# #66 Registration Form — Beginner

## What it does
A sign-up form with real client-side validation and a success summary.

## Features
- Name, email format, 10-digit Indian mobile, DOB with age check (13+), city, terms checkbox
- Password strength meter and confirm-password match, inline error messages
- Summary panel after successful registration
- Saved to localStorage — **plain password is never stored**, only a SHA-256 hash

## How to run
Open `index.html` by double-clicking it. Works offline via `file://`.

## Tech
Single HTML file, inline CSS/JavaScript, Web Crypto (`crypto.subtle`).

## Honest limitations
- Client-side validation is UX only; a real product must validate and hash passwords on a server with a slow KDF (bcrypt/argon2), not plain SHA-256 in the browser.
- No account is actually created anywhere — this is a front-end demo.

Built by MITHAIGHAR TOUFIQ
