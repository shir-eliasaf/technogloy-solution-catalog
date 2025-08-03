# Frontend Application

This is an Angular application that displays technology solutions from the backend API.

![Screenshot of the main dashboard](assets/main-page.png)

## Features

- **View All Solutions**: Display a list of all available technology solutions
- **Search & Filter**: Search solutions by name/description and filter by category
- **Solution Details**: Each solution shows:
  - Name and description
  - Category
  - URL (clickable link)
  - Release year
  - Available versions
- **Add New Solution**: Add new solutions
- **Responsive Design**: Works on desktop and mobile devices

## Prerequisites

- Node.js (version 16 or higher)
- Angular CLI
- Backend solutions service running on port 3000

## Installation

1. Install dependencies:

```bash
npm install
```

## Development

1. Start the development server:

```bash
ng serve
```

2. Open your browser and navigate to `http://localhost:4200`

3. The application will automatically redirect to `/solutions` and display the solutions list

## Backend Requirements

Make sure the backend solutions service is running on `http://localhost:3000` with the following endpoints:

- `GET /solutions` - Get all solutions
- `GET /solutions/search?query=&category=` - Search solutions

## API Response Format

The backend should return solutions in the following format:

```json
[
  {
    "_id": "string",
    "name": "string",
    "description": "string",
    "category": {
      "_id": "string",
      "name": "string"
    },
    "url": "string",
    "releaseYear": "number",
    "versions": ["string"],
    "competitors": ["string"]
  }
]
```

## Build

To build the application for production:

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.
