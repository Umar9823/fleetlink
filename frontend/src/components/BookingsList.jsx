import React, { useEffect, useState } from "react";
import api from "../api";
import { XCircle, Loader2 } from "lucide-react"; 
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function BookingsList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.getBookings();
      setBookings(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "❌ Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);


  const confirmDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div className="flex flex-col gap-3">
          <p className="text-gray-800 font-medium">
            ❓ Cancel this booking?
          </p>
          <div className="flex gap-3">
            <button
              onClick={async () => {
                try {
                  await api.deleteBooking(id);
                  setBookings((prev) => prev.filter((b) => b._id !== id));
                  toast.success("✅ Booking cancelled successfully!");
                } catch (err) {
                  toast.error(err.response?.data?.message || "❌ Delete failed");
                }
                closeToast();
              }}
              className="px-3 py-1 text-sm rounded bg-red-600 text-white hover:bg-red-700"
            >
              Yes, Cancel
            </button>
            <button
              onClick={closeToast}
              className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300"
            >
              No
            </button>
          </div>
        </div>
      ),
      {
        position: "top-center",
        autoClose: false, 
        closeOnClick: false,
        draggable: false,
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto mt-14">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        🚚 All Vehicle Bookings
      </h1>

    
      {loading && (
        <div className="flex items-center text-blue-600 gap-2">
          <Loader2 className="animate-spin" size={20} />
          Loading bookings...
        </div>
      )}


      {bookings.length === 0 && !loading && (
        <div className="p-6 text-center text-gray-500 bg-gray-50 rounded-lg border">
          No bookings yet. 🚀
        </div>
      )}


      <div className="space-y-4">
        {bookings.map((b) => (
          <div
            key={b._id}
            className="bg-white p-5 rounded-xl shadow-md border hover:shadow-lg transition flex justify-between items-center"
          >
            <div className="space-y-1">
              <div className="text-lg font-semibold text-gray-800">
                {b.vehicleId?.name || "Unnamed Vehicle"}
              </div>
              <div className="text-sm text-gray-600">
                📍 {b.fromPincode} → {b.toPincode}
              </div>
              <div className="text-sm text-gray-600">
                🗓 {b.startTime ? new Date(b.startTime).toLocaleString() : ""}
                {b.endTime && (
                  <>
                    {" → "}
                    {new Date(b.endTime).toLocaleString()}
                  </>
                )}
              </div>
              <div className="text-xs text-gray-500">
                👤 Customer: {b.customerId?._id || b.customerId}
              </div>
            </div>

            <button
              onClick={() => confirmDelete(b._id)}
              className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50 hover:shadow-sm transition"
            >
              <XCircle size={16} /> Cancel
            </button>
          </div>
        ))}
      </div>


      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </div>
  );
}
