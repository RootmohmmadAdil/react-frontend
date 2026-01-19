# PashuSewa React App

A modern React application for reporting and managing injured animal reports, built with React and Vite.

## Features

- 📱 Report injured animals with photo upload
- 📍 Automatic geolocation detection
- 🤖 AI-powered animal detection (client-side)
- 👨‍💼 Admin panel for NGOs
- 📊 Distance-based filtering for nearby reports
- 🎨 Modern, responsive UI

## Tech Stack

- React 18
- React Router v6
- Vite
- Vanilla CSS
- Cloudflare Workers (Backend)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the react-frontend directory:
```bash
cd react-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```
VITE_API_URL=your_cloudflare_worker_url
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
react-frontend/
├── public/
├── src/
│   ├── components/      # Reusable UI components
│   │   └── ReportCard.jsx
│   ├── pages/          # Page components
│   │   ├── UserReport.jsx
│   │   └── AdminPanel.jsx
│   ├── services/       # API services
│   │   └── api.js
│   ├── utils/          # Utility functions
│   │   └── animalDetection.js
│   ├── config/         # Configuration files
│   │   └── api.js
│   ├── App.jsx         # Main App component
│   ├── App.css
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Features Overview

### User Interface
- Simple report submission form
- Image upload with preview
- Automatic location detection
- View recent reports
- Responsive design for mobile and desktop

### Admin Panel
- View all reports
- Filter by status (Pending, In Progress, Resolved)
- Distance-based filtering (within radius)
- Update report status
- View report images and details
- Google Maps integration for locations

## API Endpoints

The app connects to a Cloudflare Workers backend with the following endpoints:

- `POST /api/report` - Submit a new report
- `GET /api/reports` - Get all reports
- `GET /api/ngo/reports` - Get NGO reports
- `POST /api/update-status` - Update report status

## Environment Variables

- `VITE_API_URL` - Your Cloudflare Worker URL

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
