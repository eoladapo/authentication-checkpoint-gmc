# AI security review — authentication checkpoint

## Prompt to use (save a screenshot of this prompt and the response)

> Act as a backend application security reviewer. Review the authentication code in
> `backend/src/routes/auth.js`, `backend/src/models/User.js`, `backend/src/app.js`,
> `backend/src/server.js`, and the environment configuration.
>
> Check specifically for plain-text password storage or comparison, weak input
> validation, exposed secrets, unsafe CORS configuration, and improper error
> handling. Identify concrete risks, explain their impact, and recommend practical
> fixes. Do not assume a control exists unless you can point to the code that
> implements it.

## Review findings and fixes applied

1. **Weak input validation could allow malformed or unreasonable values.**
   Registration now checks that all fields are strings and non-empty, validates
   email format, limits name length, and requires a password between 8 and 72
   characters. The password limit also avoids exceeding bcrypt's effective
   input-length limit.

2. **A permissive CORS policy could allow untrusted websites to call the API.**
   The backend now uses an explicit origin allowlist from `CLIENT_ORIGIN` rather
   than `cors()` with unrestricted defaults. Set this value to the exact frontend
   origin(s) before deployment.

3. **Secrets must not be committed or exposed in source code.**
   The backend reads `MONGO_URI` and `JWT_SECRET` from environment variables;
   `.env` is ignored by Git. The included `.env` contains development placeholders:
   replace the JWT secret with a long random secret and use a private database URI.
   Never commit real credentials.

4. **Login errors should not reveal whether an account exists.**
   Both an unknown email and an incorrect password return the same
   `Invalid email or password` message. A rate limiter also reduces repeated
   login attempts.

## Password handling verification

- Registration hashes the password with `bcrypt.hash(password, 12)`.
- The User schema sets `select: false` for the password field.
- Login explicitly selects the hash and checks it using `bcrypt.compare()`.
- Register and login responses contain only the user's id, name, and email (plus
  the JWT on successful login); they never return the password or password hash.

## Additional production considerations

- For production, prefer storing JWTs in secure, HttpOnly, SameSite cookies when
  the application architecture supports it. `localStorage` is used here because
  the checkpoint explicitly requests it, but it is accessible to JavaScript and
  therefore exposed if an XSS vulnerability occurs.
- Use HTTPS in production, rotate secrets, and configure a managed database with
  least-privilege credentials.
- Consider email verification, password reset, audit logging, and automated
  authentication tests before launch.
- Do not expose detailed stack traces or database errors to clients.
