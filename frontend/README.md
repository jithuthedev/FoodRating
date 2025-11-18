# Food Rating & Reviews App

A beautiful React application for submitting food reviews and viewing review summaries with ratings. The app features a modern, responsive design with review submission, star rating visualization, and paginated review listings.

## Features

- ✍️ **Review Submission**: Submit food reviews with automatic star rating prediction
- 📊 **Review Summary**: Visual bar chart showing distribution of ratings (1-5 stars)
- 📝 **Review List**: Paginated display of all reviews (20 per page)
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API endpoint (optional):
   - Create a `.env` file in the root directory
   - Add your API base URL:
   ```
   VITE_API_BASE_URL=http://localhost:8000/api
   ```
   - If not set, defaults to `http://localhost:8000/api`

## Running the Application

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## API Endpoints

The application expects the following API endpoints:

### 1. Submit Review (POST)
```
POST /api/reviews
Body: { "review": "Your review text here" }
Response: { "id": 1, "review": "...", "rating": 4, "date": "..." }
```

### 2. Get Review Summary (GET)
```
GET /api/reviews/summary
Response: { "5star": 20, "4star": 12, "3star": 5, "2star": 2, "1star": 1 }
```
or
```
Response: { "5": 20, "4": 12, "3": 5, "2": 2, "1": 1 }
```

### 3. Get Reviews List (GET)
```
GET /api/reviews?page=1&limit=20
Response: {
  "reviews": [
    { "id": 1, "review": "...", "rating": 4, "date": "..." },
    ...
  ],
  "total": 50,
  "totalPages": 3
}
```
or simple array format:
```
Response: [
  { "id": 1, "review": "...", "rating": 4, "date": "..." },
  ...
]
```

## Project Structure

```
food-rating-app/
├── src/
│   ├── components/
│   │   ├── ReviewForm.jsx       # Review submission form
│   │   ├── ReviewForm.css
│   │   ├── ReviewSummary.jsx    # Rating summary with bar chart
│   │   ├── ReviewSummary.css
│   │   ├── ReviewList.jsx       # Paginated review list
│   │   └── ReviewList.css
│   ├── services/
│   │   └── api.js               # API service functions
│   ├── App.jsx                  # Main app component
│   ├── App.css
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- React 18
- Vite
- Axios
- CSS3 (with modern features like gradients and animations)

## Customization

- **API Base URL**: Modify `src/services/api.js` or set `VITE_API_BASE_URL` in `.env`
- **Reviews per page**: Change `reviewsPerPage` constant in `src/App.jsx`
- **Colors**: Modify CSS variables and gradient colors in component CSS files
- **Styling**: All components have their own CSS files for easy customization

## License

MIT

