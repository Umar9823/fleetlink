import React, { useState } from "react";
import api from "../api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddVehicleForm({ onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [capacityKg, setCapacityKg] = useState("");
  const [tyres, setTyres] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name,
        capacityKg: Number(capacityKg),
        tyres: Number(tyres),
      };

      await api.addVehicle(payload);

      toast.success("✅ Vehicle added successfully!");
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "❌ Failed to add vehicle");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-96 animate-fadeIn">
        <h2 className="text-xl font-semibold text-gray-800 mb-5 text-center">
          🚛 Add New Vehicle
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
      
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Name
            </label>
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g., Tata Ace"
            />
          </div>

         
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Capacity (Kg)
            </label>
            <input
              type="number"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={capacityKg}
              onChange={(e) => setCapacityKg(e.target.value)}
              required
              placeholder="e.g., 1500"
            />
          </div>

      
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Tyres
            </label>
            <input
              type="number"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={tyres}
              onChange={(e) => setTyres(e.target.value)}
              required
              placeholder="e.g., 4"
            />
          </div>

          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
