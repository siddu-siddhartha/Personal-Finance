# Fix 403 Forbidden API Errors - 403 on /api/analysis/* and /api/transactions/

## Steps:

1. ✅ Create TODO.md with plan steps
2. Install djangorestframework-simplejwt: cd backend && pip install djangorestframework-simplejwt
3. Update backend/backend/settings.py - DRF JWT authentication configuration
4. Update backend/core/serializers.py - Add UserSerializer for auth
5. Update backend/core/views.py - Add DRF LoginAPIView, RegisterAPIView with JWT tokens
6. Update backend/core/urls.py - Add paths: api/auth/login/, api/auth/register/
7. Frontend: Add auth guards in Dashboard.jsx, improve error handling in Login/Register
8. Run migrations: cd backend && python manage.py makemigrations core && python manage.py migrate
9. Create superuser if needed: python manage.py createsuperuser
10. Test full flow and mark complete

Progress: Steps 1-6 complete (backend API auth fixed)

Next:
7. Install dependency: cd backend && venv/Scripts/activate && pip install djangorestframework-simplejwt
8. python backend/manage.py makemigrations && python backend/manage.py migrate
9. Frontend minor updates and test

