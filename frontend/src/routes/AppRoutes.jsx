import React from "react";
import { Routes, Route } from "react-router-dom";

import BookingsList from "../components/BookingsList";

import VehiclesList from "../components/VehiclesList";
import SearchPage from "../components/SearchPage";


const AppRoutes = () => {
  return (
    <Routes>
      
      <Route
        path="/bookings"
        element={ <BookingsList />}/>


      <Route
        path="/vehicles"
        element={<VehiclesList />}/>

      <Route
        path="/"
        element={<SearchPage /> }/>
    </Routes>
  );
};

export default AppRoutes;
