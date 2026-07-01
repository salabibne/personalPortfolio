# Portfolio Backend API Documentation

The backend has been configured using Express, TypeScript, and Mongoose as requested.

## Project Structure

- `server.ts`: The main entry point containing all Express controllers, routes, and Mongoose DB connections.
- `.env.example`: Defines the environment variables needed (`MONGODB_URI`, `JWT_SECRET`, `SMTP_*`).
- `package.json`: Configured to build the `server.ts` utilizing `vite` and `esbuild`.

## Admin Auth

- `POST /api/auth/login`
  - Body: `{ "username": "admin", "password": "your_password" }`
  - Returns a JWT token to be passed in the `Authorization` header as `Bearer <token>` for protected routes.

## Contact Form

- `POST /api/contact`
  - Body: `{ "name": "John Doe", "email": "john@example.com", "message": "Hello!" }`
  - Note: This endpoint has a rate limit of 5 requests per 15 minutes per IP address. Emits email via Nodemailer if SMTP configured.

## Projects

- `GET /api/projects` - Get all projects (Public)
- `GET /api/projects/:id` - Get single project (Public)
- `POST /api/projects` - Create a new project (Admin Only)
  - Body: `{ "title": "...", "description": "...", "tags": ["a", "b"], "repoLink": "..." }`
- `PUT /api/projects/:id` - Update a project (Admin Only)
- `DELETE /api/projects/:id` - Delete a project (Admin Only)

*(The schema endpoints for Experience, Case Studies, Certifications, etc. can be expanded following the same pattern as Projects in `server.ts`)*
