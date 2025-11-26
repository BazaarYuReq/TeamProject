"use client";
import { Search } from "lucide-react";
import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center bg-gray-100 rounded-xl px-4 py-2 gap-2 w-full"
    >
      <Search className="w-5 h-5 text-gray-500" />
      <input
        type="text"
        placeholder="Search..."
        className="bg-transparent outline-none flex-1"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  );
}
