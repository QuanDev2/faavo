# Faavo - Place Collection Sharing App

A mobile-first application that allows users to share their collections of places with friends and groups. Built with React Native and Expo for cross-platform compatibility.

## Features

- 🗺️ **Interactive Map Interface** - Custom map view without generic location markers
- 📍 **Place Search & Save** - Search for places and save them to collections
- 📁 **Collection Management** - Create, organize, and manage place collections
- 👥 **Group Sharing** - Share collections with friend groups
- 🔄 **Real-time Updates** - Live updates when friends add places
- 📱 **Mobile-First Design** - Optimized for mobile with desktop support

## Tech Stack

### Frontend
- **React Native with Expo** - Cross-platform mobile development
- **React Native Web** - Desktop web support
- **TypeScript** - Type safety and better DX
- **Expo Router** - File-based routing
- **React Query** - Server state management

### Backend & Database
- **Supabase** - Backend-as-a-Service
  - PostgreSQL database
  - Built-in authentication
  - Real-time subscriptions
  - Row Level Security (RLS)

### Maps & Location
- **React Native Maps** - Native map integration
- **Google Places API** - Place search and details
- **Mapbox** (optional) - Alternative map provider

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd faavo
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env
   ```
   
   Fill in your API keys:
   - `EXPO_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon key
   - `EXPO_PUBLIC_GOOGLE_PLACES_API_KEY` - Google Places API key
   - `EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN` - Mapbox access token (optional)

3. **Set up Supabase:**
   - Create a new Supabase project
   - Run the SQL schema from `database/schema.sql`
   - Enable Row Level Security policies

4. **Start the development server:**
   ```bash
   npm run dev
   ```

### Development Commands

```bash
# Start development server
npm run dev

# Run on specific platforms
npm run ios          # iOS simulator
npm run android      # Android emulator
npm run web          # Web browser

# Build for production
npm run build:web    # Web build
npm run build:ios    # iOS build
npm run build:android # Android build

# Linting and type checking
npm run lint
npm run type-check
```

## Project Structure

```
faavo/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── MapView.tsx     # Custom map component
│   │   ├── PlaceSearch.tsx # Place search interface
│   │   └── CollectionList.tsx # Collection management
│   ├── hooks/              # Custom React hooks
│   │   ├── useAuth.ts      # Authentication logic
│   │   └── useCollections.ts # Collection management
│   ├── services/           # API and external services
│   │   ├── supabase.ts     # Supabase client
│   │   ├── places.ts       # Places API service
│   │   ├── collections.ts  # Collections API service
│   │   └── groups.ts       # Groups API service
│   └── types/              # TypeScript type definitions
│       └── index.ts        # Main type definitions
├── App.tsx                 # Main application component
├── app.json               # Expo configuration
├── package.json           # Dependencies and scripts
└── tsconfig.json          # TypeScript configuration
```

## Database Schema

The app uses PostgreSQL with the following main tables:

- **users** - User profiles (managed by Supabase Auth)
- **collections** - User-created place collections
- **places** - Saved places with location data
- **collection_places** - Many-to-many relationship
- **groups** - Friend groups for sharing
- **group_members** - Group membership
- **group_collections** - Collections shared with groups

## Key Features Implementation

### 1. Place Search & Saving
- Google Places API integration for place search
- Custom place saving with location data
- Support for place details, ratings, and photos

### 2. Collection Management
- Create, edit, and delete collections
- Color-coded collections for map visualization
- Toggle collections on/off for map display

### 3. Group Sharing
- Create and manage friend groups
- Share collections with groups
- Real-time updates when group members add places

### 4. Map Interface
- Custom map markers for saved places
- Collection-based filtering
- Smooth map interactions and navigation

## Deployment

### Web Deployment (Vercel)
1. Build the web version: `npm run build:web`
2. Deploy to Vercel with the `out` folder

### Mobile Deployment
1. Configure EAS Build: `eas build:configure`
2. Build for production: `eas build --platform all`
3. Submit to app stores: `eas submit`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
