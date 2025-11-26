"use client";
import FavButton from "./FavButton.js";

export default function ItemCard({ item }) {
  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg flex flex-col gap-2 w-[250px]">
      <img src={item.image} className="rounded-lg h-40 w-full object-cover" />
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">{item.name}</h2>
        <FavButton item={item} />
      </div>
      <p className="text-gray-700 dark:text-gray-300">${item.price}</p>
      <button
        onClick={addToCart}
        className="bg-green-600 text-white py-1 rounded-lg mt-2"
      >
        Add to Cart
      </button>
    </div>
  );
}
