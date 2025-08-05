# Weather Dashboard - React Assignment

A comprehensive weather dashboard built with React, TypeScript, and Vite that visualizes dynamic weather data over an interactive map with timeline controls and polygon drawing capabilities.

## 🚀 Features

### ✅ Core Requirements (All Implemented)

1. **Timeline Slider (STEP 1)**
   - 30-day window (15 days before and after today)
   - Single draggable handle for specific hour selection
   - Dual-ended range slider for time window selection
   - Hourly resolution with visual time indicators

2. **Interactive Map (STEP 2)**
   - Leaflet-based map with OpenStreetMap tiles
   - Fixed zoom level (approximately 2 sq km)
   - Move and center reset functionality
   - Polygon persistence when moving the map

3. **Polygon Drawing Tools (STEP 3)**
   - Interactive polygon drawing with click-to-add points
   - Minimum 3 points, maximum 12 points
   - Data source selection after drawing
   - Polygon management (view all, delete any)
   - Visual feedback during drawing process

4. **Data Source Sidebar (STEP 4)**
   - Multiple data source support
   - Configurable color rules with operators (=, <, >, <=, >=)
   - Threshold-based coloring system
   - Dynamic rule management (add/remove rules)

5. **Color Polygon System (STEP 5)**
   - Automatic color calculation based on weather data
   - Real-time polygon color updates
   - Support for both single time and time range modes
   - Bounding box/centroid data fetching

6. **Open-Meteo API Integration (STEP 6)**
   - Real API integration with fallback to mock data
   - Temperature data fetching with caching
   - Support for multiple weather parameters
   - Efficient data handling for polygon regions

7. **Dynamic Updates (STEP 7)**
   - Real-time polygon color updates on timeline changes
   - Automatic data fetching for new time windows
   - Visual feedback during updates
   - Optimized performance with caching

### 🎯 Bonus Features

- **Multiple Data Sources**: Support for different weather parameters
- **Polygon Management**: View, delete, and manage drawn polygons
- **Color Rule System**: Excel/Google Sheets-like filtering interface
- **Responsive Design**: Mobile-friendly layout
- **Data Caching**: Optimized API usage with intelligent caching
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Visual feedback during data operations

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **State Management**: Zustand
- **UI Components**: Ant Design
- **Mapping**: Leaflet with React-Leaflet
- **Charts/Sliders**: React-Range, Recharts
- **Styling**: CSS with Ant Design theme customization

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎮 How to Use

### Timeline Control
1. Use the timeline slider at the top to select specific hours or time ranges
2. Toggle between single mode and range mode using the button
3. The selected time is displayed below the slider

### Drawing Polygons
1. Click the "Draw Polygon" button to enter drawing mode
2. Click on the map to add points (minimum 3, maximum 12)
3. Click "Finish" when done drawing
4. Select a data source for the polygon
5. The polygon will be created and colored based on weather data

### Managing Data Sources
1. Use the sidebar on the left to configure data sources
2. Add new data sources with the "Add Data Source" button
3. Configure color rules for each data source
4. Rules determine polygon colors based on weather values

### Viewing Results
- Polygons automatically update colors based on the selected timeline
- Use the polygon list on the map to manage existing polygons
- Weather data is fetched and cached automatically

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx   # Main dashboard layout
│   ├── TimelineSlider.tsx # Timeline control component
│   ├── Map.tsx         # Interactive map component
│   └── DataSourceSidebar.tsx # Data source configuration
├── hooks/              # Custom React hooks
│   └── useWeatherData.ts # Weather data management
├── services/           # API and external services
│   └── weatherApi.ts   # Open-Meteo API integration
├── store/              # State management
│   └── useStore.ts     # Zustand store configuration
├── types/              # TypeScript type definitions
│   └── index.ts        # Interface definitions
├── utils/              # Utility functions
│   └── colorUtils.ts   # Color calculation utilities
└── App.tsx             # Main application component
```

## 🔧 Configuration

### API Configuration
The application uses the Open-Meteo API for weather data. In development, mock data is used by default. To use real API data:

1. Update the `fetchWeatherData` function in `src/services/weatherApi.ts`
2. Replace mock data calls with real API calls
3. Handle API rate limiting and errors appropriately

### Customization
- **Colors**: Modify the color palette in `src/utils/colorUtils.ts`
- **Map Center**: Change default map location in `src/components/Map.tsx`
- **Timeline Range**: Adjust the 30-day window in `src/store/useStore.ts`

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with default settings

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings if needed

### Other Platforms
The application can be deployed to any static hosting platform that supports React applications.

## 🐛 Troubleshooting

### Common Issues

1. **Map not loading**
   - Check internet connection
   - Verify Leaflet CSS is imported
   - Check browser console for errors

2. **API errors**
   - Verify Open-Meteo API is accessible
   - Check network tab for failed requests
   - Application falls back to mock data

3. **Polygon drawing issues**
   - Ensure drawing mode is activated
   - Check minimum/maximum point requirements
   - Verify map click events are working

### Development Tips

- Use browser dev tools to inspect component state
- Check the Zustand store for state management issues
- Monitor network requests for API-related problems

## 📝 Development Notes

- **State Management**: Uses Zustand for lightweight, efficient state management
- **Performance**: Implements data caching to minimize API calls
- **Type Safety**: Full TypeScript implementation for better development experience
- **Responsive**: Mobile-friendly design with responsive breakpoints
- **Accessibility**: Follows Ant Design accessibility guidelines

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for educational and assignment purposes.

---

**Note**: This application is designed to demonstrate React development skills and follows the assignment requirements closely. All core features are implemented with additional bonus features for enhanced functionality.
