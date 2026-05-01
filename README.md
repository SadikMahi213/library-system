# Library System - Online Book Borrowing Platform

A fully-featured online book borrowing platform built with Next.js, TypeScript, and modern web technologies.

## Purpose

This project implements a complete library management system where users can browse, search, and borrow books online. Users can register, login, view their profile, and manage their borrowed books.

## Live URL

[https://library-system.vercel.app](https://library-system.vercel.app) (placeholder)

## Features

- **User Authentication**: Secure login/registration with email/password and Google OAuth
- **Book Browsing**: Browse all books with search and category filtering
- **Book Details**: View detailed information about each book
- **Borrowing System**: Borrow books with availability tracking
- **Profile Management**: View and update user profile information
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Modern UI**: Built with DaisyUI and Tailwind CSS for beautiful interfaces
- **Protected Routes**: Certain pages require authentication
- **Loading States**: Smooth UX with loading indicators
- **Error Handling**: Proper error messages and validation

## NPM Packages Used

- **Framework**: next@16.2.4, react@19.2.4, react-dom@19.2.4
- **UI**: daisyui@latest (Tailwind CSS component library)
- **Styling**: tailwindcss@4, @tailwindcss/postcss@^4
- **Authentication**: better-auth (complete authentication solution)
- **Forms**: react-hook-form (form handling and validation)
- **Validation**: zod (schema validation)
- **Database**: mongoose (MongoDB object modeling)
- **Development**: typescript@^5, eslint@^9, eslint-config-next@16.2.4
- **Animations**: animate.css (CSS animations)
- **Types**: @types/node@^20, @types/react@^19, @types/react-dom@^19

## Environment Variables

Create a `.env.local` file with the following variables:

```env
MONGODB_URI=mongodb://localhost:27017/library
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env.local`
4. Run database seeding: `npx ts-node scripts/seed.ts`
5. Start the development server: `npm run dev`
6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                    # Next.js app router
├── components/             # Reusable components
├── lib/                    # Utilities, database, auth
│   ├── db.ts              # MongoDB connection
│   ├── models/            # Database models
│   ├── auth.ts            # Authentication setup
│   └── auth-client.ts     # Auth client hooks
├── scripts/                # Utility scripts
│   └── seed.ts            # Database seeder
└── types/                  # TypeScript type definitions
```

## Architecture

This application follows clean architecture principles:
- Separation of concerns between UI, business logic, and data layers
- Reusable components and utility functions
- Type-safe APIs with TypeScript
- Scalable folder structure
- Protected routes using middleware patterns

## Responsive Design

The application is fully responsive and tested on:
- Mobile devices (320px width)
- Tablets (768px width)
- Desktop/laptop screens (1024px+ width)

## Animation Usage

This project uses **animate.css** for smooth entrance animations and transitions throughout the UI, providing an enhanced user experience.

## Deployment

The application is ready for deployment on Vercel or any Node.js hosting platform. Simply connect your repository and Vercel will handle the build and deployment automatically.

## Future Improvements

- Add book return functionality
- Implement user borrowing history
- Add book ratings and reviews
- Implement reservation system for unavailable books
- Add admin dashboard for book management
- Integrate payment processing for premium features

---

Built with ❤️ using Next.js and modern web technologies