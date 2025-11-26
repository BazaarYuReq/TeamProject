"use client";
import { useEffect, useState } from "react";

export default function FavButton({ item }) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    setFav(favs.some((f) => f.id === item.id));
  }, [item.id]);

  const toggle = () => {
    let favs = JSON.parse(localStorage.getItem("favourites")) || [];

    if (fav) {
      favs = favs.filter((f) => f.id !== item.id);
      setFav(false);
    } else {
      favs.push(item);
      setFav(true);
    }

    localStorage.setItem("favourites", JSON.stringify(favs));
  };

  return <button onClick={toggle} className="text-xl">{fav ? "❤️" : "🤍"}</button>;
}
