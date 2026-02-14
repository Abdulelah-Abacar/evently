# Evently - Event Management Platform

<p align="center">
  <img src="public/icon.svg" alt="Evently Logo" width="200" />
</p>

<p align="center">
  A full-stack event management platform built with Next.js, Apollo Server, GraphQL, and MongoDB.
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#project-structure">Project Structure</a> •
  <a href="#graphql-api">GraphQL API</a> •
  <a href="#environment-variables">Environment Variables</a>
</p>

---

## 📌 Features

### User Features

- 🔐 **User Authentication** - Register and login with JWT-based authentication
- 🎉 **Browse Events** - View all available events with filtering and search
- 📅 **Book Events** - Reserve spots at events you're interested in
- ➕ **Create Events** - Create and publish your own events
- 📋 **Manage Bookings** - View and manage your event bookings
- 🔄 **Real-time Updates** - Live event updates via GraphQL subscriptions

### Admin Features

- 🗑️ **Delete Events** - Remove events from the platform
- 📊 **View All Bookings** - See all bookings across the platform

---

## 🛠 Tech Stack

### Frontend

| Technology                                                 | Version  | Description                             |
| ---------------------------------------------------------- | -------- | --------------------------------------- |
| [Next.js](https://nextjs.org/)                             | 16.0.7   | React framework with App Router         |
| [React](https://react.dev/)                                | 19.2.0   | UI library                              |
| [Apollo Client](https://www.apollographql.com/docs/react/) | ^3.5.10  | GraphQL client                          |
| [Tailwind CSS](https://tailwindcss.com/)                   | ^4.1.9   | Utility-first CSS framework             |
| [shadcn/ui](https://ui.shadcn.com/)                        | -        | Reusable components built with Radix UI |
| [Radix UI](https://www.radix-ui.com/)                      | -        | Headless UI components                  |
| [Zod](https://zod.dev/)                                    | 3.25.76  | TypeScript-first schema validation      |
| [Lucide React](https://lucide.dev/)                        | ^0.454.0 | Icon library                            |

### Backend

| Technology                                                                      | Version | Description             |
| ------------------------------------------------------------------------------- | ------- | ----------------------- |
| [Apollo Server](https://www.apollographql.com/docs/apollo-server/)              | ^3.6.3  | GraphQL server          |
| [Express](https://expressjs.com/)                                               | ^4.18.2 | Web framework           |
| [MongoDB](https://www.mongodb.com/)                                             | -       | NoSQL database          |
| [Mongoose](https://mongoosejs.com/)                                             | ^8.0.3  | MongoDB ODM             |
| [GraphQL](https://graphql.org/)                                                 | ^15.8.0 | Query language for APIs |
| [GraphQL Subscriptions](https://github.com/apollographql/graphql-subscriptions) | ^1.2.1  | Real-time subscriptions |
| [JSON Web Token](https://jwt.io/)                                               | ^9.0.2  | Authentication          |
| [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js)                               | ^2.4.3  | Password hashing        |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**

```
bash
   git clone <repository-url>
   cd evently

```

2. **Install frontend dependencies**

```
bash
   # Using npm
   npm install

   # Or using pnpm
   pnpm install

```

3. **Install backend dependencies**

```
bash
   cd backend
   npm install
   cd ..

```

### Environment Variables

Create a `.env` file in the `backend` directory:

```
env
PORT=4000
DB_URL=mongodb://localhost:27017/evently
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

### Running the Application

1. **Start the backend server** (Terminal 1)

```
bash
   cd backend
   npm start

```

The GraphQL server will start at `http://localhost:4000/graphql`

2. **Start the frontend development server** (Terminal 2)

```
bash
   npm run dev

```

The application will be available at `http://localhost:3000`

---

## 📁 Project Structure

```
evently/
├── app/                        # Next.js App Router
│   ├── bookings/              # User bookings page
│   │   └── page.tsx
│   ├── login/                 # Login page
│   │   └── page.tsx
│   ├── register/              # Registration page
│   │   └── page.tsx
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
│
├── backend/                   # GraphQL Backend
│   ├── index.js              # Server entry point
│   ├── middlewares/          # Express middlewares
│   │   └── isLogin.js
│   ├── models/               # Mongoose models
│   │   ├── booking.js
│   │   ├── event.js
│   │   └── user.js
│   ├── resolvers/            # GraphQL resolvers
│   │   ├── auth.js
│   │   ├── booking.js
│   │   ├── event.js
│   │   ├── index.js
│   │   └── transform.js
│   ├── schema/               # GraphQL schema
│   │   └── index.js
│   └── package.json
│
├── components/               # React components
│   ├── apollo-wrapper.tsx    # Apollo Client provider
│   ├── auth-form.tsx         # Authentication form
│   ├── booking-card.tsx      # Booking display card
│   ├── create-event-modal.tsx # Event creation modal
│   ├── event-card.tsx        # Event display card
│   ├── event-modal.tsx        # Event details modal
│   ├── navbar.tsx            # Navigation bar
│   ├── theme-provider.tsx    # Theme context provider
│   └── ui/                   # shadcn/ui components
│
├── context/                  # React contexts
│   └── AuthContext.ts        # Authentication context
│
├── hooks/                    # Custom React hooks
│   ├── use-mobile.ts
│   ├── use-toast.ts
│   └── useAuthRedirect.ts
│
├── lib/                      # Utilities and configurations
│   ├── apollo-client.ts      # Apollo Client setup
│   ├── events-context.tsx   # Events state management
│   └── utils.ts              # Helper functions
│
├── public/                   # Static assets
│   └── images/
│
├── styles/                   # Additional styles
│   └── globals.css
│
├── components.json           # shadcn/ui configuration
├── next.config.mjs           # Next.js configuration
├── package.json              # Frontend dependencies
├── postcss.config.mjs        # PostCSS configuration
└── tsconfig.json             # TypeScript configuration
```

---

## 🔗 GraphQL API

### Queries

```
graphql
# Get all events
query GetEvents {
  events {
    _id
    title
    description
    price
    date
    creator {
      _id
      username
      email
    }
  }
}

# Get user's bookings (requires authentication)
query GetBookings {
  bookings {
    _id
    event {
      _id
      title
      price
      date
    }
    createdAt
    updatedAt
  }
}

# Get events created by a specific user
query GetUserEvents($userId: ID!) {
  getUserEvents(userId: $userId) {
    _id
    title
    description
    price
    date
  }
}
```

### Mutations

```
graphql
# Register a new user
mutation Register($userInput: UserInput!) {
  createUser(userInput: $userInput) {
    token
    userId
    username
  }
}

# Login
mutation Login($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    token
    userId
    username
  }
}

# Create a new event (requires authentication)
mutation CreateEvent($eventInput: EventInput!) {
  createEvent(eventInput: $eventInput) {
    _id
    title
    description
    price
    date
  }
}

# Book an event (requires authentication)
mutation BookEvent($eventId: ID!) {
  bookEvent(eventId: $eventId) {
    _id
    event {
      _id
      title
    }
    user {
      _id
      username
    }
  }
}

# Cancel a booking (requires authentication)
mutation CancelBooking($bookingId: ID!) {
  cancelBooking(bookingId: $bookingId) {
    _id
    title
  }
}

# Delete an event (requires authentication)
mutation DeleteEvent($eventId: ID!) {
  deleteEvent(eventId: $eventId) {
    _id
    title
  }
}
```

### Subscriptions

```
graphql
# Subscribe to new events
subscription OnEventAdded {
  eventAdded {
    _id
    title
    description
    price
    date
    creator {
      _id
      username
    }
  }
}
```

### Input Types

```
graphql
input UserInput {
  username: String
  email: String!
  password: String!
}

input EventInput {
  title: String!
  description: String!
  price: Float!
  date: String!
}
```

---

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. After logging in
or registering, you'll receive a token that must be included in the
`Authorization` header of subsequent requests:

```
Authorization: Bearer <your-token>
```

---

## 🎨 UI Components

The project uses [shadcn/ui](https://ui.shadcn.com/) components built on top of
[Radix UI](https://www.radix-ui.com/) primitives. These include:

- Button
- Card
- Dialog/Modal
- Form
- Input
- Select
- Toast
- Calendar
- And many more...

All components are located in `components/ui/` and are fully customizable.

---

## 📱 Responsive Design

The application is fully responsive and works on mobile, tablet, and desktop
devices. The UI adapts to different screen sizes using Tailwind CSS's responsive
utilities.

---

## 🔧 Scripts

### Frontend (package.json)

| Script          | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

### Backend (backend/package.json)

| Script      | Description                   |
| ----------- | ----------------------------- |
| `npm start` | Start the server with nodemon |
| `npm test`  | Run tests                     |

---

## 📝 License

This project is licensed under the ISC License.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Apollo GraphQL](https://www.apollographql.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

<p align="center">Made with ❤️</p>
