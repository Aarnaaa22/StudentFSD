# Student Records API

A RESTful API for managing student records, built with Node.js and Express. Includes a minimalistic UI.

## Endpoints

| Method   | Endpoint          | Description            |
|----------|-------------------|------------------------|
| GET      | /students         | Get all students       |
| GET      | /students/:id     | Get a specific student |
| POST     | /students         | Add a new student      |
| PATCH    | /students/:id     | Update student details |
| DELETE   | /students/:id     | Delete a student       |

### Student Schema
```json
{
  "id": "uuid",
  "name": "string",
  "branch": "string",
  "year": "number (1–4)"
}
```

## Local Development

```bash
npm install
npm run dev       # uses nodemon for hot-reload
# or
npm start         # production mode
```

Open http://localhost:3000

## Deployment

### Vercel
1. Push to GitHub
2. Import repo at vercel.com → auto-detects `vercel.json`
3. Deploy ✓

### Railway
1. Push to GitHub
2. New project → Deploy from GitHub repo
3. Railway reads `Procfile` and `package.json` automatically
4. Deploy ✓

### GitHub Actions (CI)
Add a `.github/workflows/deploy.yml` if you want automated deploys on push.

## File Structure

```
student-api/
├── api/
│   └── index.js        # Express app + all routes
├── public/
│   └── index.html      # Minimalistic UI
├── .gitignore
├── package.json
├── Procfile            # Railway
├── vercel.json         # Vercel
└── README.md
```