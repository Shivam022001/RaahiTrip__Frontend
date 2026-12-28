import { createBrowserRouter } from "react-router-dom";
import Layout from "../layouts/Layout";
import About from "../pages/About";
import Contact from "../pages/Contact";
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
  { path: "/register", element: <Register /> }, // 👈 yahan capital R ko small r kar diya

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
  {
      path: "/vendor/dashboard",
      element: <VendorDashboard />  
  },
  {
      path: "/vendor/register",
      element: <VendorRegister />
  },
  {
      path: "/vendor/booking",
      element: <BookingManagement />  
  },
   {
      path: "/vendor/rommanagement",
      element: <RoomManagement />  
  }
]);

export default router;