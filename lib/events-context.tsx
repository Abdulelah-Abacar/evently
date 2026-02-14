"use client";

import type React from "react";
import { createContext, useContext, useState, useEffect } from "react";

export interface Event {
  _id: string;
  title: string;
  date: string;
  price: number;
  description: string;
  creator: {
    _id: string;
    username: string;
    email: string;
  };
}

export interface Booking {
  _id: string;
  event: Event;
  user: {
    _id: string;
    username: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface User {
  userId: string;
  username: string;
  token: string;
}

interface EventsContextType {
  user: User | null;
  events: Event[];
  bookings: Booking[];
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    username: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
  fetchEvents: () => Promise<void>;
  fetchBookings: () => Promise<void>;
  createEvent: (eventData: {
    title: string;
    description: string;
    price: number;
    date: string;
  }) => Promise<void>;
  bookEvent: (eventId: string) => Promise<void>;
  cancelBooking: (bookingId: string) => Promise<void>;
  deleteEvent: (eventId: string) => Promise<void>;
  getUserEvents: (userId: string) => Promise<Event[]>;
  isEventBooked: (eventId: string) => boolean;
  clearError: () => void;
}

const EventsContext = createContext<EventsContextType | null>(null);

const GRAPHQL_ENDPOINT =
  process.env.NEXT_PUBLIC_GRAPHQL_URL || "http://localhost:4000/graphql";

export function EventsProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("events-user");
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (err) {
        console.error("Error parsing saved user:", err);
        localStorage.removeItem("events-user");
      }
    }
    setIsInitialized(true);
  }, []);

  // GraphQL request helper
  const graphqlRequest = async (query: string, variables?: any) => {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    // Backend expects format: "JWT <token>" (slices at position 4)
    if (user?.token) {
      headers["Authorization"] = `JWT ${user.token}`;
    }

    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify({ query, variables }),
    });

    const result = await response.json();

    if (result.errors) {
      throw new Error(result.errors[0].message);
    }

    return result.data;
  };

  // Fetch all events
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await graphqlRequest(`
        query {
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
      `);
      setEvents(data.events || []);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching events:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user bookings (requires authentication)
  const fetchBookings = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError(null);
      const data = await graphqlRequest(`
        query {
          bookings {
            _id
            createdAt
            updatedAt
            event {
              _id
              title
              description
              price
              date
            }
          }
        }
      `);
      // Sort bookings by createdAt descending (newest first)
      const sortedBookings = (data.bookings || []).sort(
        (a: Booking, b: Booking) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        }
      );
      setBookings(sortedBookings);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching bookings:", err);
      // If bookings fail, don't block the user - just set empty array
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  // Get user events
  const getUserEvents = async (userId: string): Promise<Event[]> => {
    try {
      setLoading(true);
      setError(null);
      const data = await graphqlRequest(
        `
        query GetUserEvents($userId: ID!) {
          getUserEvents(userId: $userId) {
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
      `,
        { userId }
      );
      return data.getUserEvents || [];
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching user events:", err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await graphqlRequest(
        `
        mutation Login($email: String!, $password: String!) {
          login(email: $email, password: $password) {
            userId
            token
            username
          }
        }
      `,
        { email, password }
      );

      const userData = data.login;
      setUser(userData);
      localStorage.setItem("events-user", JSON.stringify(userData));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Register
  const register = async (
    username: string,
    email: string,
    password: string
  ) => {
    try {
      setLoading(true);
      setError(null);
      const data = await graphqlRequest(
        `
        mutation CreateUser($userInput: UserInput!) {
          createUser(userInput: $userInput) {
            userId
            token
            username
          }
        }
      `,
        {
          userInput: {
            username,
            email,
            password,
          },
        }
      );

      const userData = data.createUser;
      setUser(userData);
      localStorage.setItem("events-user", JSON.stringify(userData));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    setBookings([]);
    localStorage.removeItem("events-user");
  };

  // Create event (requires authentication)
  const createEvent = async (eventData: {
    title: string;
    description: string;
    price: number;
    date: string;
  }) => {
    if (!user) {
      throw new Error("يجب تسجيل دخولك لإنشاء مناسبة");
    }

    try {
      setLoading(true);
      setError(null);
      const data = await graphqlRequest(
        `
        mutation CreateEvent($eventInput: EventInput!) {
          createEvent(eventInput: $eventInput) {
            _id
            title
            description
            price
            date
          }
        }
      `,
        { eventInput: eventData }
      );

      // Add creator info from current user to avoid null username error
      const newEvent = {
        ...data.createEvent,
        creator: {
          _id: user.userId,
          username: user.username,
          email: "",
        },
      };

      setEvents((prev) => [newEvent, ...prev]);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Book event (requires authentication)
  const bookEvent = async (eventId: string) => {
    if (!user) {
      throw new Error("يجب تسجيل دخولك للحجز");
    }

    try {
      setLoading(true);
      setError(null);

      // Find the event to add to bookings immediately
      const eventToBook = events.find((e) => e._id === eventId);

      const data = await graphqlRequest(
        `
        mutation BookEvent($eventId: ID!) {
          bookEvent(eventId: $eventId) {
            _id
            createdAt
            updatedAt
            event {
              _id
              title
              description
              price
              date
            }
          }
        }
      `,
        { eventId }
      );

      // Create booking with full event data for immediate UI update
      const newBooking: Booking = {
        _id: data.bookEvent._id,
        createdAt: data.bookEvent.createdAt,
        updatedAt: data.bookEvent.updatedAt,
        event: eventToBook || data.bookEvent.event,
        user: {
          _id: user.userId,
          username: user.username,
          email: "",
        },
      };

      setBookings((prev) => [...prev, newBooking]);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Cancel booking (requires authentication)
  const cancelBooking = async (bookingId: string) => {
    if (!user) {
      throw new Error("يجب تسجيل دخولك");
    }

    try {
      setLoading(true);
      setError(null);
      await graphqlRequest(
        `
        mutation CancelBooking($bookingId: ID!) {
          cancelBooking(bookingId: $bookingId) {
            _id
          }
        }
      `,
        { bookingId }
      );

      setBookings((prev) => prev.filter((b) => b._id !== bookingId));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete event
  const deleteEvent = async (eventId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await graphqlRequest(
        `
        mutation DeleteEvent($eventId: ID!) {
          deleteEvent(eventId: $eventId) {
            _id
          }
        }
      `,
        { eventId }
      );

      // Backend returns all remaining events after deletion
      if (data.deleteEvent) {
        setEvents(data.deleteEvent);
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Check if event is booked by current user
  const isEventBooked = (eventId: string) => {
    return bookings.some((b) => b.event._id === eventId);
  };

  // Fetch events on mount (after initialization)
  useEffect(() => {
    if (isInitialized) {
      fetchEvents();
    }
  }, [isInitialized]);

  // Fetch bookings when user logs in
  useEffect(() => {
    if (user && isInitialized) {
      fetchBookings();
    }
  }, [user, isInitialized]);

  const clearError = () => setError(null);

  return (
    <EventsContext.Provider
      value={{
        user,
        events,
        bookings,
        loading,
        error,
        login,
        register,
        logout,
        fetchEvents,
        fetchBookings,
        createEvent,
        bookEvent,
        cancelBooking,
        deleteEvent,
        getUserEvents,
        isEventBooked,
        clearError,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error("useEvents must be used within an EventsProvider");
  }
  return context;
}
