# Aayu Frontend — React + Tailwind

Elder-care web app frontend, connected to the Spring Boot backend for
registration, login and account APIs. Pages whose backend APIs are not
built yet (appointments, medicines, SOS, nursing, notifications, admin)
still use sample data from `src/context/AppContext.jsx`.

## Run

First start MySQL and the Spring Boot backend (port 8080). Then:

```bash
npm install
npm run dev
```

Open http://localhost:5173

Backend address is set in `.env` as `VITE_API_BASE_URL=http://localhost:8080`.

## Connected APIs (all 9 backend APIs)

| API | Where it is used |
| --- | --- |
| `POST /api/v1/auth/register/senior` | Register → Senior |
| `POST /api/v1/auth/register/family` | Register → Family Member |
| `POST /api/v1/auth/register/doctor` | Register → Doctor |
| `POST /api/v1/auth/login` | Login (role-wise) |
| `POST /api/v1/auth/refresh` | Automatic, when access token expires |
| `POST /api/v1/auth/logout` | Logout in every header |
| `GET /api/v1/me` | On page load, to confirm saved login |
| `PATCH /api/v1/me/language` | English / Hindi / Marathi switch |
| `PUT /api/v1/me/password` | Change Password in profile menu |
| `POST /api/v1/senior/connection-code` | Senior → Family & Access |
| `GET /api/v1/senior/family-requests` | Senior → Family & Access |
| `POST /api/v1/senior/family-requests/{id}/approve` | Senior approves family |
| `POST /api/v1/senior/family-requests/{id}/reject` | Senior rejects/revokes family |
| `PATCH /api/v1/senior/family-requests/{id}/permissions` | Senior Manage Access |
| `POST /api/v1/family/connect` | Family → Connect with Senior |
| `GET /api/v1/family/seniors` | Family dashboard, header, profile |

All calls go through `src/services/api.js`. Tokens are saved in
`localStorage` as `aayu-token` and `aayu-refresh-token`.

Notes:

- Email is required for every registration (backend rule).
- Senior Address is required (backend rule).
- Family connection: senior generates a 6-digit code in Family & Access,
  family member connects with that code, senior approves the request.
  Family dashboard then shows the real connected senior name.
- A newly registered doctor cannot login until admin approval. There is
  no admin approval API yet, so approval is done directly in the database
  for now (`doctors.approval_status = 'APPROVED'`).

## Project structure

```text
src/
  assets/        photos and logo
  components/    shared UI (Logo, LanguageSwitch, headers, Modal,
                 ChangePasswordModal)
  context/       AppContext.jsx — shared state for all sections
  data/          sampleData.js — sample doctors, nursing services
  i18n/          translations.js — English / Hindi / Marathi text
  services/      api.js — all Spring Boot API calls (one place)
  pages/
    public/      Landing, Login, Register
    senior/      SeniorDashboard, HealthCare, Nursing, FindDoctor,
                 MyAppointments, SeniorProfile, Help
    family/      FamilyDashboard, FamilyHealthCare, FamilyNursing,
                 FamilyAppointments, FamilyNotifications, FamilyProfile
    doctor/      DoctorDashboard, DoctorAppointments, DoctorProfile,
                 DoctorNotifications (Help redirects to /help)
    admin/       AdminDashboard (placeholder, pages coming next)
  App.jsx        routes only
```

## Routes

- Public: `/`, `/login`, `/register`
- Senior: `/senior`, `/healthcare`, `/nursing`, `/doctors`, `/appointments`, `/profile`, `/help`
- Family: `/family`, `/family/healthcare`, `/family/nursing`, `/family/appointments`, `/family/notifications`, `/family/profile`
- Doctor: `/doctor`, `/doctor/appointments`, `/doctor/profile`, `/doctor/notifications`
- Admin: `/admin`

Login redirects by backend role: SENIOR → `/senior`,
FAMILY_MEMBER → `/family`, DOCTOR → `/doctor`, ADMIN → `/admin`.
