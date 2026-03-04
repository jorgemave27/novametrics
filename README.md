# NovaMetrics (Django + React) — Proyecto Final Full Stack

Repositorio completo (MVP funcional) con:
- Backend: Django + DRF + JWT + multi-tenant por header `X-Tenant-ID`
- DB: PostgreSQL
- Frontend: React (Vite) consumiendo APIs
- Export CSV y endpoints cross-tenant (admin)

## Requisitos
- Python 3.12+
- Node 18+
- PostgreSQL local **o** Docker

---

## Opción A: Correr con Docker (solo DB + backend)
1) Copia env:
```bash
cp backend/.env.example backend/.env
```

2) Levanta:
```bash
docker compose up --build
```

3) En otra terminal, crea migraciones y superuser:
```bash
docker exec -it novametrics-backend bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
exit
```

Backend: http://localhost:8000

---

## Opción B: Correr todo local (recomendado para desarrollo)
### Backend
```bash
cd backend
cp .env.example .env
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8000
```

### Frontend
```bash
cd frontend
npm i
npm run dev
```
Frontend: http://localhost:5173

---

## Flujo de uso
1) Register: crea tenant + usuario admin
   - POST /api/auth/register/
2) Login:
   - POST /api/auth/login/ -> access token
3) El frontend llama /api/auth/me/ para obtener `tenant_id` y lo guarda.
4) Para endpoints de eventos/dashboard tenant se requiere:
   - Authorization: Bearer <token>
   - X-Tenant-ID: <tenant_id>
5) Admin (solo admin):
   - GET /api/dashboard/admin/ranking/
   - GET /api/dashboard/admin/comparison/

---

## Endpoints principales
### Auth
- POST /api/auth/register/
- POST /api/auth/login/
- POST /api/auth/refresh/
- GET  /api/auth/me/

### Events (requieren X-Tenant-ID)
- POST /api/events/create/
- GET  /api/events/?page=1&event_type=...&q=...
- GET  /api/events/export/

### Dashboard
- GET /api/dashboard/summary/ (tenant)
- GET /api/dashboard/admin/ranking/ (admin)
- GET /api/dashboard/admin/comparison/ (admin)

---

## Nota
Este repo es un MVP completo y extensible: puedes agregar gráficas (Recharts), refresh token UI, roles más finos, etc.
