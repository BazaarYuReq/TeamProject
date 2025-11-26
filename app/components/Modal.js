// app/components/Modal.js
"use client";
import React from "react";

export default function Modal({ isVisible, onClose, children }) {
  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* BLUR BACKGROUND */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />

      {/* MODAL CONTENT */}
      <div
        className="
          relative z-10
          bg-white dark:bg-gray-900
          p-6 rounded-xl shadow-2xl
          max-w-lg w-full
          max-h-[80vh]
          overflow-y-auto
        "
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-black dark:hover:text-white"
          onClick={onClose}
        >
          ✖
        </button>

        {children}
      </div>
    </div>
  );
}
