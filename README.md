# College Dating App

An educational prototype of a Tinder-like mobile application tailored for college students. It includes:

- College email registration with OTP verification
- Swipe to match, profile setup, and match-based messaging
- Membership system unlocking chat for ₹50 via Stripe
- Node.js/Express backend with MongoDB database
- React Native (Expo) frontend with college-themed UI (placeholder styles)

## Project Structure

```
/client      # React Native mobile application
/server      # Express backend API and database models
```

## Getting Started

1. **Clone repository** and open workspace in VS Code.
2. **Install dependencies**
   - `cd server && npm install`
   - `cd ../client && npm install`
  - also install Expo packages: `expo install @react-native-async-storage/async-storage`
3. **Configuration**
   - Copy `server/.env.example` to `.env` and fill values (Mongo URI, JWT secret, SMTP settings, Stripe keys, FRONTEND_URL).
4. **Run backend**
   - `cd server && npm run dev` (requires MongoDB running locally)
5. **Run frontend**
   - `cd client && expo start`
   - Use an emulator or physical device to load the app.

## Features to implement/extend

- Swipe logic and UI (e.g. `react-native-deck-swiper`)
- Chat message retrieval and real-time updates (WebSocket or long polling)
- Secure storage of JWT in AsyncStorage (see `client/api.js` for axios instance)
- Enhanced admin dashboard (web or built‑into mobile) for monitoring (see `client/screens/Admin.js`)
- UI theming with college colors and logos
- Proper error handling and form validation

## Deployment

You can deploy the server to any cloud hosting (Heroku, Vercel, AWS) and connect the client by updating `FRONTEND_URL` and API endpoints.

---

This scaffold provides modular code ready for further development and cloud deployment.
