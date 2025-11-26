"use client";
import React, { useEffect, useState } from "react";
import Modal from "../components/Modal";
import Link from "next/link";
import { useTheme } from "../context/ThemeContext";
import { Search, Home, ShoppingCart, Heart } from "lucide-react"; // ⭐ ADDED ICONS

export default function MakhMarketplace() {
  const LS_KEY = "small_marketplace_items_v1";
  const FAV_KEY = "small_marketplace_favourites_v1";
  const CART_KEY = "small_marketplace_cart_v1";

  const { theme, toggleTheme } = useTheme();
  const [selectedItem, setSelectedItem] = useState(null);
  const [items, setItems] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [cart, setCart] = useState([]);

  function cryptoRandomId() {
    return (
      Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9)
    );
  }

  // ⭐ SAMPLE ITEMS
  const sampleItems = [
    {
      id: cryptoRandomId(),
      title: "Handmade Mug",
      price: 12.5,
      image: "https://picsum.photos/seed/mug/400/300",
      description: "Ceramic mug, 350ml",
      stock: 10,
      createdAt: Date.now(),
      approved: true,
    },
    {
      id: cryptoRandomId(),
      title: "Acrylic Poster",
      price: 8.0,
      image: "https://picsum.photos/seed/poster/400/300",
      description: "A3 poster, matte finish",
      stock: 5,
      createdAt: Date.now() - 1000 * 60 * 60,
      approved: true,
    },
  ];

  // Load approved items + favourites + cart
  useEffect(() => {
    const loadApprovedItems = () => {
      const rawApproved = localStorage.getItem(LS_KEY);
      let approvedItems = rawApproved ? JSON.parse(rawApproved) : sampleItems;
      approvedItems = approvedItems.filter((item) => item.approved);
      setItems(approvedItems);

      const rawFavs = localStorage.getItem(FAV_KEY);
      setFavourites(rawFavs ? JSON.parse(rawFavs) : []);

      const rawCart = localStorage.getItem(CART_KEY);
      setCart(rawCart ? JSON.parse(rawCart) : []);
    };

    loadApprovedItems();

    const handleStorageChange = () => loadApprovedItems();
    window.addEventListener("storage", handleStorageChange);
    return () =>
      window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Persist items / favourites / cart
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const formattedPrice = (p) => `$${Number(p).toFixed(2)}`;

  const toggleFavourite = (item) => {
    if (favourites.some((f) => f.id === item.id)) {
      setFavourites(favourites.filter((f) => f.id !== item.id));
    } else {
      setFavourites([...favourites, item]);
    }
  };

  const addToCart = (item) => setCart([...cart, item]);

  const handleBuy = (id) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== id) return it;
        if (it.stock <= 0) return it;
        addToCart(it);
        return { ...it, stock: it.stock - 1 };
      })
    );
  };

  // ⭐ FILTERING STATE
  const [query, setQuery] = useState("");

  const visibleItems = items.filter(
    (it) =>
      it.title.toLowerCase().includes(query.toLowerCase()) ||
      it.description.toLowerCase().includes(query.toLowerCase())
  );

  // ⭐ SIDEBAR COMPONENT (built inside same file)
const Sidebar = () => (
  <aside className="fixed left-0 top-0 h-screen w-56 bg-white shadow-md p-5 flex flex-col gap-4 dark:bg-purple-950">

    {/* ⭐ GO BACK BUTTON HERE */}
    <h2 className="text-xl font-bold mb-2 mt-2">Menu</h2>

    <Link className="flex items-center gap-2" href="/">
      <Home /> Home
    </Link>

    <Link className="flex items-center gap-2" href="/shoppingcart">
      <ShoppingCart /> Cart ({cart.length})
    </Link>

    <Link className="flex items-center gap-2" href="/favourites">
      <Heart /> Favourites ({favourites.length})
    </Link>
        <button
      onClick={() => window.history.back()}
      className="flex items-center gap-2 pl-8 py-1 rounded hover:bg-gray-100 dark:hover:bg-purple-800 text-1xl"
    >
      Go Back
    </button>

  </aside>
);


  return (
    <div className="min-h-screen flex bg-white dark:bg-purple-900 dark:text-white">
      {/* ⭐ LEFT SIDEBAR */}
      <Sidebar cartCount={cart.length} favCount={favourites.length} />

      {/* ⭐ MAIN CONTENT (shifted right) */}
      <div className="flex-1 ml-56 p-6">
        <div className="max-w-5xl mx-auto">

          {/* ⭐ SEARCH BAR */}
          <div className="mb-4 flex items-center bg-gray-100 dark:bg-purple-800 px-4 py-2 rounded-xl gap-2">
            <Search className="text-gray-500" />
            <input
              type="text"
              placeholder="Search items..."
              className="bg-transparent outline-none flex-1"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* HEADER */}
          <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h1 className="text-2xl font-extrabold">MAKH Marketplace</h1>

            <div className="flex gap-2">
              <Link href="/add-item">
                <button className="bg-purple-800 w-[120px] h-[30px] rounded text-white">
                  Add items
                </button>
              </Link>

              <Link href="/admin/requests">
                <button className="bg-red-600 w-[120px] h-[30px] rounded text-white">
                  Admin Panel
                </button>
              </Link>
            </div>
          </header>

          {/* ITEMS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow flex flex-col overflow-hidden transform transition hover:scale-105 cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="h-40 bg-gray-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-3 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-gray-500">
                        {item.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">
                        {formattedPrice(item.price)}
                      </div>
                      <div className="text-xs text-gray-500">
                        Stock: {item.stock}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBuy(item.id);
                      }}
                      className={`flex-1 px-2 py-1 rounded ${
                        item.stock > 0
                          ? "bg-green-600 text-white hover:bg-green-700"
                          : "bg-gray-200 text-gray-600 cursor-not-allowed"
                      }`}
                    >
                      Buy
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavourite(item);
                      }}
                      className={`px-3 py-1 border rounded ${
                        favourites.some((f) => f.id === item.id)
                          ? "bg-red-100 text-red-600"
                          : ""
                      }`}
                    >
                      {favourites.some((f) => f.id === item.id) ? "♥" : "♡"}
                    </button>
                  </div>

                  <div className="mt-3 text-xs text-gray-400">
                    Added: {new Date(item.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {visibleItems.length === 0 && (
            <div className="text-center text-gray-500 mt-8">
              No items found — try a different search.
            </div>
          )}

          <footer className="mt-8 text-center text-sm text-gray-500">
            This is a demo marketplace (data stored locally).
          </footer>
        </div>

        {/* MODAL */}
        <Modal
          isVisible={!!selectedItem}
          onClose={() => setSelectedItem(null)}
        >
          {selectedItem && (
            <div className="space-y-4">
              <img
                src={selectedItem.image}
                className="w-full max-h-80 object-contain rounded-lg mb-4 bg-white"
              />

              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">{selectedItem.title}</h2>
                <button
                  onClick={() => toggleFavourite(selectedItem)}
                  className="text-2xl"
                >
                  {favourites.some((f) => f.id === selectedItem.id)
                    ? "❤️"
                    : "🤍"}
                </button>
              </div>

              <p className="text-gray-600">{selectedItem.description}</p>
              <p className="font-semibold">Price: ${selectedItem.price}</p>
              <p className="text-sm text-gray-500">
                Stock: {selectedItem.stock}
              </p>

              <button
                onClick={() => addToCart(selectedItem)}
                className={`w-full py-2 rounded mt-2 ${
                  selectedItem.stock > 0
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                Add to Cart
              </button>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}
