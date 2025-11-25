# API Integration Documentation

This app uses public dummy APIs for authentication and data fetching.

## Authentication API (DummyJSON)

**Base URL:** `https://dummyjson.com`

### Login
- **Endpoint:** `POST /auth/login`
- **Request Body:**
  ```json
  {
    "username": "string",
    "password": "string"
  }
  ```
- **Response:**
  ```json
  {
    "id": 1,
    "username": "string",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "gender": "string",
    "image": "string",
    "token": "string"
  }
  ```

### Register
- **Endpoint:** `POST /users/add`
- **Request Body:**
  ```json
  {
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "username": "string",
    "password": "string"
  }
  ```

**Test Credentials:**
- Username: `kminchelle` or `atuny0`
- Password: `0lelplR` or `9uQFF1Lh`

## Events API (Open Library)

**Base URL:** `https://openlibrary.org`

### Fetch Events
- **Endpoint:** `GET /subjects/education.json?limit=20`
- **Response:** Returns education-related books that are transformed into event format

### Event Details
- **Endpoint:** `GET /works/{workId}.json`
- Transforms book data into event format

## Data Transformation

The app transforms Open Library book data into university events:
- Book titles → Event titles
- Book descriptions → Event descriptions
- Book covers → Event images
- Categories are assigned (Technology, Academic, Cultural, Sports, Career, Research)
- Status is assigned (active, upcoming, popular, past)
- Dates are generated dynamically
- Locations and organizers are assigned from predefined lists

## Fallback Data

If the API fails, the app uses fallback event data stored locally to ensure the app continues to function.

## Error Handling

- Network errors are caught and user-friendly messages are displayed
- API errors are handled gracefully with fallback data
- Authentication errors show specific error messages





