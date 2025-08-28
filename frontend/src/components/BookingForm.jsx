import React, { useState } from "react";
import api from "../api";


const fakeUser = { _id: "cust123" };

export default function BookingForm({
  vehicleId,
  vehicleName,
  defaultFrom,
  defaultTo,
  defaultStart,
}) {
  const [fromPincode, setFromPincode] = useState(defaultFrom || "");
  const [toPincode, setToPincode] = useState(defaultTo || "");
  const [startTime, setStartTime] = useState(defaultStart || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!fakeUser) {
      setMessage("⚠️ Please login to book.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        vehicleId,
        fromPincode,
        toPincode,
        startTime,
        customerId: fakeUser._id,
      };
      await api.createBooking(payload);
      setMessage("✅ Booking created successfully!");
      setFromPincode("");
      setToPincode("");
      setStartTime("");
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Failed to create booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="mt-4 p-6 bg-white rounded-2xl shadow-md border space-y-4"
    >
      <h2 className="text-lg font-semibold text-gray-800 flex items-center">
        🚚 Book Vehicle {vehicleName ? `- ${vehicleName}` : ""}
      </h2>

 
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          From Pincode
        </label>
        <input
          type="text"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={fromPincode}
          onChange={(e) => setFromPincode(e.target.value)}
          placeholder="Enter source pincode"
          required
        />
      </div>

    
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          To Pincode
        </label>
        <input
          type="text"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={toPincode}
          onChange={(e) => setToPincode(e.target.value)}
          placeholder="Enter destination pincode"
          required
        />
      </div>


      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Start Date & Time
        </label>
        <input
          type="datetime-local"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
        />
      </div>

  
      <button
        disabled={loading}
        className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md 
                   hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 focus:outline-none 
                   disabled:bg-blue-300 transition duration-200"
      >
        {loading ? "⏳ Booking..." : "✅ Book Now"}
      </button>


      {message && (
        <div
          className={`text-sm mt-3 text-center font-medium ${
            message.includes("✅")
              ? "text-green-600"
              : message.includes("⚠️")
              ? "text-yellow-600"
              : "text-red-600"
          }`}
        >
          {message}
        </div>
      )}
    </form>
  );
}
