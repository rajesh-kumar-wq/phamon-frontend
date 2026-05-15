# PHAMON Frontend (React + Vite + JSX + Plain CSS)

## Install
```
npm install
```

## Run
```
npm run dev
```

App runs at http://localhost:5173

Set VITE_API_BASE_URL in `.env` to point to Django backend.

## Admin Panel

Admin login route:
```
http://localhost:5173/admin/login
```

Protected admin dashboard:
```
http://localhost:5173/admin
```

The account must be a Django superuser, staff account, or a user whose backend role is `ADMIN`.
