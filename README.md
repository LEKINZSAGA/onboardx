# OnboardX - Web3 Onboarding Platform

A production-ready Next.js 14 application designed to help users learn Web3, explore career paths, discover airdrops, and track cryptocurrency markets.

## Features

- **Firebase Authentication** - Google Sign-In integration
- **Protected Routes** - Secure authentication flow with route protection
- **Education Hub** - Comprehensive Web3 learning modules with progress tracking
- **Career Paths** - Personalized roadmaps for 5 different Web3 roles
- **Airdrops Tracker** - Track and manage crypto airdrop opportunities
- **Market Data** - Real-time cryptocurrency prices via CoinGecko API
- **Progress Tracking** - Save and sync learning progress with Firestore
- **Dark Theme** - Modern, professional dark UI with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firestore
- **Icons**: Lucide React
- **API**: CoinGecko (crypto market data)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project created
- Firebase Authentication (Google provider) enabled
- Firestore database created

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory with your Firebase credentials:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Firestore Setup

The app uses three main collections:

1. **users** - Stores user profile data
   - uid, name, email, createdAt, selectedRole

2. **progress** - Tracks user progress across modules
   - userId, sectionType (education/career/airdrop), itemId, status

3. **airdrops** - Contains airdrop opportunities
   - id, projectName, description, link, difficulty, createdAt

### Seeding Airdrops Data

The airdrops collection needs to be seeded with initial data. You can do this by:

1. Importing the `seedAirdrops` function from `/lib/seedAirdrops.ts`
2. Calling it once from a component (e.g., in useEffect on the airdrops page)
3. Or manually adding documents to Firestore Console

## Project Structure

```
/workspace
├── app/
│   ├── dashboard/        # Dashboard page
│   ├── education/        # Education module
│   ├── career/           # Career paths
│   ├── airdrops/         # Airdrops tracker
│   ├── market/           # Market data
│   ├── profile/          # User profile
│   ├── login/            # Login page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Root redirect
│   ├── providers.tsx     # Context providers
│   └── globals.css       # Global styles
├── components/
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── DashboardLayout.tsx   # Protected layout wrapper
│   ├── ProtectedRoute.tsx    # Auth guard component
│   ├── LoadingSpinner.tsx    # Loading state
│   ├── EmptyState.tsx        # Empty state component
│   └── LoadingSkeleton.tsx   # Skeleton loader
├── lib/
│   ├── firebase.ts           # Firebase config
│   ├── context/
│   │   └── AuthContext.tsx   # Auth context provider
│   └── seedAirdrops.ts       # Airdrops seed data
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## Key Features Breakdown

### Authentication Flow
1. User visits app → redirected to `/login`
2. User signs in with Google
3. User data saved to Firestore `users` collection
4. User redirected to `/dashboard`
5. All routes protected by auth guard

### Education Module
- 6 learning sections (Web3 Basics, DeFi, Wallet Security, Smart Contracts, NFTs, Onchain Research)
- Progress bar showing completion percentage
- Checkbox system for tracking completed items
- Progress saved to Firestore in real-time

### Career Paths
- 5 role options: Developer, Community Manager, Content Creator, Research Analyst, Trader
- Each role includes: required skills, tools, roadmap steps, estimated timeline
- Roadmap progress tracking with Firestore sync
- Role selection saved to user profile

### Airdrops Tracker
- Table view of airdrop opportunities
- Status tracking: Not Started / In Progress / Done
- Difficulty badges (Easy/Medium/Hard)
- Direct links to projects
- Progress synced with Firestore

### Market Page
- Real-time crypto data from CoinGecko API
- Top 10 cryptocurrencies by market cap
- Price, 24h change, market cap display
- Auto-refresh every 5 minutes
- Manual refresh button
- Color-coded gains/losses

## Design System

### Colors
- Background: `#0f172a` (deep dark)
- Card Background: `#1e293b` (lighter dark)
- Accent: `#3b82f6` (electric blue)
- Text: White and gray variations

### Components
- Rounded corners: `rounded-xl`
- Smooth transitions: `transition-all duration-200`
- Hover effects on cards and buttons
- Consistent spacing and padding
- Professional shadow effects

## Deployment

### Environment Variables
Make sure to set all Firebase environment variables in your deployment platform:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Build & Deploy → Environment

### Build Command
```bash
npm run build
```

### Deployment Platforms
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **Railway**
- Any platform supporting Node.js 18+

## Security Notes

- All routes (except `/login`) are protected by authentication
- Firebase security rules should be configured to allow:
  - Users to read/write their own data in `users` collection
  - Users to read/write their own progress in `progress` collection
  - All authenticated users to read `airdrops` collection
- Environment variables are used for all sensitive Firebase credentials
- No API keys or secrets committed to repository

## Future Enhancements

- User profile editing
- Achievement badges
- Social features (friends, leaderboards)
- More detailed analytics
- Push notifications for new airdrops
- Mobile app version
- Additional learning modules
- Quizzes and assessments

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.