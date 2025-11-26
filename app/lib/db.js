"use client";

const ITEMS_KEY = "small_marketplace_items_v1";
const PENDING_KEY = "pending_items_v1";
const FAV_KEY = "small_marketplace_favourites_v1";
const CART_KEY = "small_marketplace_cart_v1";

// ========== ITEMS (approved) ==========
export function getItems() {
  return JSON.parse(localStorage.getItem(ITEMS_KEY) || "[]");
}

export function saveItems(items) {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
}

// ========== PENDING ==========
export function getPending() {
  return JSON.parse(localStorage.getItem(PENDING_KEY) || "[]");
}

export function savePending(items) {
  localStorage.setItem(PENDING_KEY, JSON.stringify(items));
}

// ========== APPROVAL ==========
export function approveItem(id) {
  const pending = getPending();
  const item = pending.find((p) => p.id === id);
  if (!item) return;

  const approvedItem = { ...item, approved: true };
  saveItems([...getItems(), approvedItem]);

  const updatedPending = pending.filter((p) => p.id !== id);
  savePending(updatedPending);

  window.dispatchEvent(new Event("storage"));
}

export function rejectItem(id) {
  const updated = getPending().filter((p) => p.id !== id);
  savePending(updated);
  window.dispatchEvent(new Event("storage"));
}

// ========== FAVOURITES ==========
export function getFavourites() {
  return JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
}

export function saveFavourites(favs) {
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
}

// ========== CART ==========
export function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}