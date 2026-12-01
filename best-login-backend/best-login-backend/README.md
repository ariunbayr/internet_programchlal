# PostgreSQL ашигласан Login Backend (Next.js API-only)

## Ажиллуулах
1. PostgreSQL дээр `best_login` database үүсгэнэ (pgAdmin эсвэл `CREATE DATABASE best_login;`).
2. `npm install`
3. `.env.example` → `.env.local` болгож `DATABASE_URL`, `JWT_SECRET`, `APP_ORIGIN` тохируулна.
4. `npm run db:init` (database/schema.sql ажиллана)
5. `npm run dev` → http://localhost:4000

## Endpoint
| Method | URL | Тайлбар |
|---|---|---|
| GET | /api/health | DB холболт шалгана |
| POST | /api/auth/register | `{ fullName, email, password }` → 201 / 400 / 409 |
| POST | /api/auth/login | `{ email, password }` → 200 + Set-Cookie / 401 |
| GET | /api/auth/me | cookie → 200 / 401 |
| POST | /api/auth/logout | cookie устгана |

## Postman дараалал
health → register → login → cookie jar-д `access_token` шалгах → me (200) → logout → me (401)

## Frontend-ээс дуудах
```ts
await fetch("http://localhost:4000/api/auth/login", {
  method: "POST",
  credentials: "include",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});
```
Frontend-ийн origin нь `.env.local` доторх `APP_ORIGIN`-той таарах ёстой.

## Анхаарах
- Logout нь cookie устгана, JWT-г revoke хийхгүй (exp = 15 минут).
- Production-д HTTPS, rate limit, CSRF бодлого, PostgreSQL SSL хэрэгтэй.
- `bcryptjs` нь `bcrypt`-тэй ижил алгоритм (Windows дээр native build-ийн асуудалгүй).
