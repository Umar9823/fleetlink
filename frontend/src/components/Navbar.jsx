import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/", label: "Book Vehicle" },
    { to: "/bookings", label: "Bookings" },
    { to: "/vehicles", label: "Vehicles" },
  ];

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">

        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition"
        >
          Fleetlink
        </Link>

      
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-medium transition ${
                location.pathname === link.to
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

   
        <button
          className="md:hidden p-2 text-gray-600 hover:text-blue-600"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      
      {open && (
        <div className="md:hidden bg-white border-t shadow-sm">
          <div className="flex flex-col p-4 space-y-3">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-medium ${
                  location.pathname === link.to
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
