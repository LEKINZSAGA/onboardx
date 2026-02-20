# Deployment Guide - OnboardX

## Prerequisites Checklist

Before deploying, ensure you have:

- [x] Firebase project created
- [x] Google Sign-In enabled in Firebase Authentication
- [x] Firestore database created
- [x] All Firebase credentials available
- [x] Deployment platform account (Vercel recommended)

## Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: "OnboardX" (or your choice)
4. Disable Google Analytics (optional)
5. Click "Create Project"

### 2. Enable Google Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Select "Sign-in method" tab
4. Click on "Google"
5. Toggle "Enable"
6. Add your support email
7. Click "Save"

### 3. Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Select "Start in production mode"
4. Choose your database location
5. Click "Enable"

### 4. Configure Firestore Security Rules

Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Progress collection - users can only read/write their own progress
    match /progress/{progressId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
    }
    
    // Airdrops collection - all authenticated users can read
    match /airdrops/{airdropId} {
      allow read: if request.auth != null;
      allow write: if false; // Only allow writes from admin/backend
    }
  }
}
```

### 5. Get Firebase Credentials

1. In Firebase Console, click the gear icon → **Project Settings**
2. Scroll to "Your apps" section
3. Click the web icon (</>) to add a web app
4. Register app with nickname "OnboardX Web"
5. Copy the `firebaseConfig` object values
6. You'll need:
   - API Key
   - Auth Domain
   - Project ID
   - Storage Bucket
   - Messaging Sender ID
   - App ID

### 6. Seed Airdrops Data (One-time setup)

After deploying, you need to seed the airdrops collection. You can either:

**Option A: Manual in Firestore Console**
1. Go to Firestore Database
2. Create collection "airdrops"
3. Add documents manually using data from `/lib/seedAirdrops.ts`

**Option B: Programmatic (Recommended)**
1. Temporarily import and call `seedAirdrops()` in a component
2. Visit that page once after deployment
3. Remove the seed call after data is populated

## Vercel Deployment (Recommended)

### 1. Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### 2. Deploy via Vercel Dashboard

1. Go to [Vercel](https://vercel.com)
2. Sign in with GitHub/GitLab/Bitbucket
3. Click "Add New" → "Project"
4. Import your repository
5. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: .next

### 3. Add Environment Variables

In Vercel Project Settings → Environment Variables, add:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Deploy

Click "Deploy" - Vercel will automatically build and deploy your app.

### 5. Add Authorized Domain to Firebase

1. Go to Firebase Console → Authentication → Settings → Authorized domains
2. Add your Vercel deployment URL (e.g., `onboardx.vercel.app`)
3. Click "Add domain"

## Alternative: Netlify Deployment

### 1. Deploy via Netlify Dashboard

1. Go to [Netlify](https://netlify.com)
2. Sign in
3. Click "Add new site" → "Import an existing project"
4. Connect to your Git provider
5. Select repository
6. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`

### 2. Add Environment Variables

In Site Settings → Build & Deploy → Environment, add all Firebase variables.

### 3. Add Authorized Domain to Firebase

Add your Netlify URL to Firebase authorized domains.

## Post-Deployment Checklist

- [ ] Visit your deployed app URL
- [ ] Test Google Sign-In flow
- [ ] Verify user is created in Firestore `users` collection
- [ ] Test navigation to all pages
- [ ] Complete an education item and verify progress saves
- [ ] Select a career path and verify it saves
- [ ] Update airdrop status and verify it saves
- [ ] Check market page loads crypto data
- [ ] Test logout functionality
- [ ] Verify protected routes redirect to login when logged out

## Troubleshooting

### "Firebase: Error (auth/unauthorized-domain)"
- Add your deployment domain to Firebase authorized domains

### "Failed to fetch market data"
- CoinGecko API has rate limits - wait a few minutes and try again
- Consider upgrading to CoinGecko API Pro for production

### "Permission denied" errors in Firestore
- Check Firestore security rules are correctly configured
- Ensure user is authenticated before accessing data

### Environment variables not working
- Ensure all variables start with `NEXT_PUBLIC_`
- Redeploy after adding environment variables
- Clear build cache if needed

### Blank page after deployment
- Check browser console for errors
- Verify all environment variables are set
- Check build logs for errors

## Production Optimization

### Performance
- Next.js automatically optimizes images and code
- Consider adding a CDN for static assets
- Enable Vercel Analytics for monitoring

### Monitoring
- Set up Firebase Analytics
- Use Vercel Analytics for performance metrics
- Monitor CoinGecko API usage

### Security
- Regularly update dependencies
- Review Firestore security rules
- Monitor Firebase Authentication logs
- Set up Firebase App Check for additional security

## Maintenance

### Regular Tasks
- Update dependencies monthly: `npm update`
- Monitor CoinGecko API rate limits
- Review user feedback and fix bugs
- Add new airdrop opportunities to Firestore

### Scaling Considerations
- CoinGecko API: Upgrade to paid plan for higher limits
- Firebase: Monitor usage and upgrade plan if needed
- Consider adding caching for market data
- Optimize Firestore queries for large user bases

## Support

If you encounter issues during deployment:
1. Check build logs for errors
2. Review Firebase Console for authentication/database issues
3. Verify all environment variables are correctly set
4. Check browser console for client-side errors

For additional help, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vercel Documentation](https://vercel.com/docs)