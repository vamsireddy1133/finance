# Neumog Finance Admin Panel

A premium, custom admin panel built with Next.js, MongoDB, and NextAuth.

## Features
- **Modern Dashboard**: Real-time business metrics with visual status indicators.
- **Client Management**: Full list of clients with contact details.
- **Invoice Tracking**: Manage billings with status tracking (Paid, Pending, Overdue).
- **Secure Authentication**: NextAuth integration with Bcrypt password hashing.
- **Premium UI**: Glassmorphism design, dark mode, and smooth animations.

## Tech Stack
- **Framework**: Next.js 15+ (App Router)
- **Database**: MongoDB with Mongoose
- **Auth**: NextAuth.js
- **Styling**: Vanilla CSS with Glassmorphism
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env.local` file with the following (already configured in this project):
    ```env
    MONGODB_URI=mongodb+srv://vamsireddy1133:Vamsi1231@cluster0.fqvzba9.mongodb.net/neumog_finance
    NEXTAUTH_SECRET=your_secret
    NEXTAUTH_URL=http://localhost:3000
    ```

3.  **Seed Database**:
    Run the server and visit `http://localhost:3000/api/seed` to populate initial data.

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```

5.  **Login Credentials**:
    - **Email**: `admin@neumog.com`
    - **Password**: `admin123`
