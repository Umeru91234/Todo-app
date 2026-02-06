# Todo App Frontend

A modern, responsive todo application built with Next.js 16+, TypeScript, and Tailwind CSS.

## Features

- **User Authentication**: Secure login and signup with Better Auth
- **Task Management**: Create, read, update, and delete tasks
- **Real-time Updates**: Optimistic UI updates for seamless experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark Mode**: Automatic dark/light mode based on system preference
- **Toast Notifications**: Visual feedback for user actions

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth
- **Database**: Neon PostgreSQL
- **State Management**: React Hooks

## Prerequisites

- Node.js 18+
- npm or yarn
- Access to the backend API (running on localhost:8000 or specified endpoint)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd todo-app/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the frontend directory with the following environment variables:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
BETTER_AUTH_SECRET=your-secret-key-here
BETTER_AUTH_URL=http://localhost:8000
```

## Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to `http://localhost:3000`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:8000` |
| `BETTER_AUTH_SECRET` | Secret key for Better Auth | `your-secret-key-here` |

## Project Structure

```
frontend/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
├── lib/                   # Utility functions and API clients
├── types/                 # TypeScript type definitions
├── contexts/              # React context providers
└── public/                # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## API Integration

The frontend communicates with the backend API through the `api-client.ts` module, which handles:
- JWT token management
- Request/response formatting
- Error handling
- Authentication headers

## Development

When developing new features:

1. Create new components in the `components/` directory
2. Add new pages in the `app/` directory following the App Router convention
3. Define TypeScript types in the `types/` directory
4. Add utility functions in the `lib/` directory

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License.
