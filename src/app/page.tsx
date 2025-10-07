"use client";
import { useState } from "react";

export default function Page() {
  const [section, setSection] = useState<"home" | "about" | "contact">("home");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-blue-700 text-white p-4 flex justify-center gap-6 shadow-md">
        <button
          onClick={() => setSection("home")}
          className={`hover:underline ${section === "home" && "font-bold underline"}`}
        >
          Home
        </button>
        <button
          onClick={() => setSection("about")}
          className={`hover:underline ${section === "about" && "font-bold underline"}`}
        >
          About
        </button>
        <button
          onClick={() => setSection("contact")}
          className={`hover:underline ${section === "contact" && "font-bold underline"}`}
        >
          Contact
        </button>
      </nav>

      {/* Home Section */}
      {section === "home" && (
        <div className="text-center mt-10">
          <img
            src="/banner.jpg"
            alt="School Banner"
            className="w-full max-h-96 object-cover rounded-lg shadow mb-8"
          />
          <h1 className="text-4xl font-bold mb-3 text-blue-700">
            Welcome to Bright Future School 🏫
          </h1>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Empowering students with knowledge, creativity, and discipline to achieve excellence.
          </p>
        </div>
      )}

      {/* About Section */}
      {section === "about" && (
        <div className="text-center mt-10">
          <h1 className="text-3xl font-bold mb-3 text-blue-700">About Our School</h1>
          <p className="text-gray-700 max-w-2xl mx-auto mb-6">
            Bright Future School has been providing quality education for over 10 years.
            Our focus is on holistic learning and development of every student.
          </p>
          <img
            src="/school2.jpeg"
            alt="Student"
            className="mx-auto w-96 rounded-lg shadow"
          />
        </div>
      )}

      {/* Contact Section */}
      {section === "contact" && (
        <div className="text-center mt-10">
          <h1 className="text-3xl font-bold mb-3 text-blue-700">Contact Us</h1>
          <p className="text-gray-700">📍 Address: Bright Future School, Lahore</p>
          <p className="text-gray-700">📞 Phone: +92 300 1234567</p>
          <p className="text-gray-700">✉️ Email: info@brightfuture.edu.pk</p>
        </div>
      )}
    </div>
  );
}
