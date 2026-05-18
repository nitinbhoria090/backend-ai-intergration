# React Frontend for Auth + Image Upload

This frontend is a React app built with Vite for the existing backend in `e:/backend_practise/authontication`.

## Available scripts

- `npm install` - install frontend dependencies
- `npm run dev` - start the development server
- `npm run build` - build production assets
- `npm run preview` - preview the production build

## Features

- Register new user
- Login existing user
- Upload image to `/api/posts`
- Uses `credentials: 'include'` to send cookies to the backend

## Notes

- The backend must be running at `http://localhost:3000`
- If you run the frontend from a different origin, the backend will need CORS support to allow credentials.
- The app currently expects `POST /api/auth/register`, `POST /api/auth/login`, and `POST /api/posts`

## Starting

1. Open a terminal in `frontend`
2. Run `npm install`
3. Run `npm run dev`
4. Open the URL shown in the terminal
