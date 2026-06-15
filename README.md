# Kidrove: AI & Robotics Summer Workshop

This project was developed as part of the Kidrove assignment. It is a responsive workshop landing page designed to provide information about the AI & Robotics Summer Workshop and allow users to register through an online form.

## Tech Stack

### Frontend

* Next.js (React)
* TypeScript
* Tailwind CSS

### Backend

* Node.js
* Express.js
* TypeScript

### Database

* MongoDB Atlas
* Mongoose

## Features

* Responsive and mobile-friendly design
* Workshop details and information section
* Learning outcomes section
* FAQ section
* Registration form with validation
* Loading state during form submission
* Backend API for handling registrations
* MongoDB integration for storing registration data

## API Endpoint

### POST `/api/enquiry`

This endpoint is used to submit workshop registration details. It validates the form data and stores the registration information in the database.

## Setup & Installation

### Backend

1. Navigate to the `server` directory.
2. Create a `.env` file and add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CORS_ORIGIN=http://localhost:3000
```

3. Install dependencies:

```bash
npm install
```

4. Start the backend server:

```bash
npm run dev
```

### Frontend

1. Navigate to the `client` directory.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

## Running the Application

* Frontend: `http://localhost:3000`
* Backend: `http://localhost:5000`

## Author

**Suhani Jha**
