import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import Layout from "../layouts/Layout";
import About from "../pages/About";
import Contact from "../pages/Contact";
import CustomerBookings from "../pages/customer/CustomerBookings";
import CustomerDashboard from "../pages/customer/CustomerDashboard";
import CustomerOverview from "../pages/customer/CustomerOverview";
import CustomerPayments from "../pages/customer/CustomerPayments";
import CustomerProfile from "../pages/customer/CustomerProfile";
import CustomerSupport from "../pages/customer/CustomerSupport";
import CustomerWishlist from "../pages/customer/CustomerWishlist";
import Home from "../pages/Home";
import HotelSearchResults from "../pages/HotelSearchResults";
import Login from "../pages/Login";
import Register from "../pages/Register";
import BookingManagement from "../pages/vendor/BookingManagement";
import RoomManagement from "../pages/vendor/RoomManagement";
import VendorDashboard from "../pages/vendor/VendorDashboard";
import VendorRegister from "../pages/VendorRegister";

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },

  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/hotels", element: <HotelSearchResults /> },
      { path: "/hotel-search", element: <HotelSearchResults /> },
    ],
  },

  // Customer Multi-Page Dashboard (Protected)
  {
    path: "/customer",
    element: (
      <ProtectedRoute allowedRoles={["customer", "user"]}>
        <CustomerDashboard />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: <CustomerOverview /> },
      { path: "bookings", element: <CustomerBookings /> },
      { path: "wishlist", element: <CustomerWishlist /> },
      { path: "payments", element: <CustomerPayments /> },
      { path: "profile", element: <CustomerProfile /> },
      { path: "support", element: <CustomerSupport /> },
    ],
  },

  // Vendor Portal (Protected)
  {
    path: "/vendor/register",
    element: <VendorRegister />,
  },
  {
    path: "/vendor/dashboard",
    element: (
      <ProtectedRoute allowedRoles={["vendor", "propertyowner"]}>
        <VendorDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/vendor/booking",
    element: (
      <ProtectedRoute allowedRoles={["vendor", "propertyowner"]}>
        <BookingManagement />
      </ProtectedRoute>
    ),
  },
  {
    path: "/vendor/rommanagement",
    element: (
      <ProtectedRoute allowedRoles={["vendor", "propertyowner"]}>
        <RoomManagement />
      </ProtectedRoute>
    ),
  },
]);

export default router;
