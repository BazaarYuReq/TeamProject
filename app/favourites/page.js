"use client";
import { useState, useEffect } from "react";
import { Search, Home, ShoppingCart, Heart } from "lucide-react"
import Link from "next/link";


export default function FavouritePage() {
  const [items, setItems] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem("small_marketplace_items_v1")) || []);
    setFavourites(JSON.parse(localStorage.getItem("small_marketplace_favourites_v1")) || []);
    setCart(JSON.parse(localStorage.getItem("small_marketplace_cart_v1")) || []);
  }, []);

  const addToCart = (id) => {
    const updated = [...cart, id];
    setCart(updated);
    localStorage.setItem("small_marketplace_cart_v1", JSON.stringify(updated));
  };

  const favouriteItems = items.filter((i) => favourites.includes(i.id));
  const Sidebar = () => (
    <aside className="fixed left-0 top-0 h-screen w-56 bg-white shadow-md p-5 flex flex-col gap-4 dark:bg-purple-950">
  
      {/* ⭐ GO BACK BUTTON HERE */}
      <h2 className="text-xl font-bold mb-2 mt-2">Menu</h2>
  
      <Link className="flex items-center gap-2" href="/makh-marketplace">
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
  <div className="flex">
    {/* Sidebar */}
    <Sidebar />

    {/* Main Content - ADD MARGIN LEFT */}
    <div className="p-6 ml-56 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full min-h-screen">
      {favouriteItems.length === 0 && (
        <p className="text-center text-gray-500 w-full">No favourites yet.</p>
      )}

      {favouriteItems.map((item) => (
        <div key={item.id} className="border rounded-2xl shadow-md p-4 bg-white">
          <img src={item.image} className="h-40 w-full object-cover rounded-xl" />
          <h2 className="text-xl font-semibold mt-3">{item.title}</h2>
          <p className="text-gray-600 text-sm mt-1">{item.description}</p>

          <div className="flex items-center justify-between mt-4">
            <span className="font-bold">${item.price}</span>
            <button
              onClick={() => addToCart(item.id)}
              className="flex items-center gap-2 border px-4 py-2 rounded-xl bg-black text-white"
            >
              <ShoppingCart size={18} /> Add
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);}
