# PlacePicker

A modern React travel planning application that helps you create and manage your personal collection of places you'd like to visit or have visited. The app uses geolocation to automatically sort available destinations by distance from your current location, making it easy to discover nearby attractions.

## Features

- 🌍 **Geolocation-based Sorting**: Automatically sorts available places by distance from your current location
- 📍 **Personal Collection**: Build and manage your own list of places to visit
- 💾 **Local Storage Persistence**: Your selected places are saved locally and persist across sessions
- 🎨 **Modern UI**: Clean, intuitive interface with modal confirmations for actions
- ⚡ **React Hooks**: Demonstrates best practices with `useEffect`, `useState`, `useCallback`, and `useRef`
- 🗺️ **Distance Calculation**: Uses the Haversine formula for accurate distance calculations between coordinates

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and development server
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling
- **Geolocation API** - Browser geolocation services
- **LocalStorage API** - Client-side data persistence

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd useEffect
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Usage

1. **Allow Location Access**: When you first open the app, grant permission for geolocation access. This allows the app to sort places by distance from your location.

2. **Select Places**: Browse the "Available Places" section and click on any place to add it to your collection.

3. **Manage Your Collection**: View your selected places in the "I'd like to visit ..." section. Click on a place to remove it (with confirmation).

4. **Automatic Sorting**: Available places are automatically sorted by distance, with the closest destinations appearing first.

## Project Structure

```
useEffect/
├── src/
│   ├── components/
│   │   ├── Places.jsx          # Displays list of places
│   │   ├── Modal.jsx           # Modal dialog component
│   │   ├── DeleteConfirmation.jsx  # Confirmation dialog
│   │   └── ProgressBar.jsx     # Progress indicator
│   ├── assets/                 # Image assets
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # Application entry point
│   ├── data.js                 # Places data and metadata
│   ├── loc.js                  # Location utilities (distance calculation)
│   └── index.css               # Global styles
├── public/
│   └── logo.png                # Application logo
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
└── vite.config.js             # Vite configuration
```

## Key Features Explained

### Geolocation Integration
The app uses the browser's Geolocation API to get your current coordinates, then calculates distances to all available places using the Haversine formula for accurate distance measurement on Earth's surface.

### State Management
- Uses React hooks for efficient state management
- `useEffect` for geolocation initialization and side effects
- `useState` for component state
- `useCallback` for memoized event handlers
- `useRef` for DOM references and stable values

### Data Persistence
Selected places are stored in the browser's localStorage, ensuring your collection persists even after closing the browser.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Compatibility

This app requires a modern browser with support for:
- ES6+ JavaScript features
- Geolocation API
- LocalStorage API
- React 19

## License

This project is open source and available under the MIT License.

