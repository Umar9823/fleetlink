import React, { useEffect, useState } from "react";
import api from "../api";
import AddVehicleForm from "./AddVehicleForm";
import { Loader2, Truck, PlusCircle } from "lucide-react";

export default function VehiclesList() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.getVehicles();
      setVehicles(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "❌ Failed to load vehicles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleVehicleAdded = () => {
    setShowForm(false);
    load(); 
  };

  return (
    <div className="max-w-5xl mx-auto p-6 mt-14">
   
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <Truck size={28} className="text-blue-600" /> All Vehicles
        </h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition"
        >
          <PlusCircle size={18} /> Add Vehicle
        </button>
      </div>

     
      {loading && (
        <div className="flex items-center justify-center text-gray-600 py-10">
          <Loader2 size={20} className="animate-spin mr-2" />
          Loading vehicles...
        </div>
      )}
      {error && (
        <div className="text-red-600 bg-red-50 border border-red-200 p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.length === 0 && !loading && (
          <div className="col-span-full text-center text-gray-500 py-10 bg-gray-50 rounded-lg border">
            No vehicles added yet. 🚚
          </div>
        )}
        {vehicles.map((v) => (
          <div
            key={v._id}
            className="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition flex flex-col justify-between"
          >
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {v.name}
              </h2>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Capacity:</span> {v.capacityKg} Kg
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Tyres:</span> {v.tyres}
              </p>
            </div>
          </div>
        ))}
      </div>


      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>
            <h2 className="text-xl font-bold mb-4">Add New Vehicle</h2>
            <AddVehicleForm
              onClose={() => setShowForm(false)}
              onSuccess={handleVehicleAdded}
            />
          </div>
        </div>
      )}
    </div>
  );
}
