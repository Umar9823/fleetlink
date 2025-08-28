import React, { useState } from "react";
import api from "../api";
import BookingForm from "./BookingForm";
import { Loader2, Truck, Search } from "lucide-react";

export default function SearchPage() {
  const [capacity, setCapacity] = useState("");
  const [fromPincode, setFromPincode] = useState("");
  const [toPincode, setToPincode] = useState("");
  const [startTime, setStartTime] = useState("");
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [openBookingId, setOpenBookingId] = useState(null);

  const search = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.getAvailableVehicles({
        capacity,
        fromPincode,
        toPincode,
        startTime,
      });
      setVehicles(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "❌ Search failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Search size={26} className="text-green-600" /> Search & Book Vehicle
      </h1>

      {/* Search Form */}
      <form
        onSubmit={search}
        className="bg-white p-6 rounded-xl shadow-md space-y-4 border"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Capacity Required (Kg)
            </label>
            <input
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              placeholder="e.g. 1000"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              From Pincode
            </label>
            <input
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              placeholder="Source pincode"
              value={fromPincode}
              onChange={(e) => setFromPincode(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              To Pincode
            </label>
            <input
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              placeholder="Destination pincode"
              value={toPincode}
              onChange={(e) => setToPincode(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Start Date & Time
            </label>
            <input
              type="datetime-local"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-green-600 text-white font-medium rounded-lg shadow-md 
                     hover:bg-green-700 focus:ring-2 focus:ring-green-400 focus:outline-none 
                     disabled:bg-green-300 transition duration-200 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} /> Searching...
            </>
          ) : (
            "🔍 Search Availability"
          )}
        </button>
      </form>

      
      {error && (
        <div className="mt-4 text-red-600 font-medium bg-red-50 p-3 rounded-lg border border-red-200">
          {error}
        </div>
      )}

  
      <div className="mt-6 space-y-4">
        {vehicles.length > 0 &&
          vehicles.map((v) => (
            <div
              key={v._id}
              className="bg-white p-5 rounded-xl shadow-md border hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Truck size={20} className="text-blue-600" /> {v.name}
                  </h2>
                  <p className="text-sm text-gray-600">
                    Capacity: <span className="font-medium">{v.capacityKg} Kg</span>
                  </p>
                  <p className="text-sm text-gray-600">Tyres: {v.tyres}</p>
                  <p className="text-sm text-gray-600">
                    Estimated Duration: {v.estimatedDuration} hr(s)
                  </p>
                </div>

                <button
                  onClick={() =>
                    setOpenBookingId(openBookingId === v._id ? null : v._id)
                  }
                  className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg shadow-md
                             hover:bg-blue-700 transition"
                >
                  {openBookingId === v._id ? "Close Booking" : "Book Now"}
                </button>
              </div>

  
              {openBookingId === v._id && (
                <div className="mt-4 border-t pt-4">
                  <BookingForm
                    vehicleId={v._id}
                    vehicleName={v.name}
                    defaultFrom={fromPincode}
                    defaultTo={toPincode}
                    defaultStart={startTime}
                  />
                </div>
              )}
            </div>
          ))}

   
        {vehicles.length === 0 && !loading && (
          <div className="text-center text-gray-500 p-6 bg-gray-50 border rounded-lg">
            No vehicles found. Try a different search. 🚚
          </div>
        )}
      </div>
    </div>
  );
}
