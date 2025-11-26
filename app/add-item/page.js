"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddItemPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
    description: "",
    stock: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function generateId() {
    return Math.random().toString(36).substring(2, 10);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      id: generateId(),
      title: form.title.trim(),
      price: Number(form.price),
      image: form.image || `https://picsum.photos/400?random=${Math.random()}`,
      description: form.description.trim(),
      stock: Number(form.stock),
      createdAt: Date.now(),
      approved: false, // 🚨 MARK AS NOT APPROVED YET
    };

    // Load PENDING items
    const pending = JSON.parse(localStorage.getItem("pending_items_v1") || "[]");

    // Add new item to pending queue
    const updatedPending = [...pending, newItem];
    localStorage.setItem("pending_items_v1", JSON.stringify(updatedPending));

    // Redirect
    router.push("/makh-market");
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-6 shadow-lg rounded-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Add New Item</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            placeholder="Item Title"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="price"
            placeholder="Price"
            type="number"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Image URL (optional)"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            className="w-full border p-2 rounded"
            rows={3}
            onChange={handleChange}
            required
          />

          <input
            name="stock"
            placeholder="Stock"
            type="number"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Submit for Admin Approval
          </button>

          <button
            type="button"
            onClick={() => router.push("/makh-market")}
            className="w-full bg-gray-300 text-black py-2 rounded-lg hover:bg-gray-400"
          >
            Cancel
          </button>
        </form>
      </div>
    </main>
  );
}
