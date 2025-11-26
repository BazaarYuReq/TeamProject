const Sidebar = () => (
  <aside className="fixed left-0 top-0 h-screen w-56 bg-grey-100 shadow-md p-5 flex flex-col gap-4 dark:bg-purple-950">
    <h2 className="text-xl font-bold mb-2 mt-2">Menu</h2>

    <Link className="flex items-center gap-2" href="/">
      <Home /> Home
    </Link>

    <Link className="flex items-center gap-2" href="/shoppingcart">
      <ShoppingCart /> Cart ({cart.length})
    </Link>

    <Link className="flex items-center gap-2" href="/favourite">
      <Heart /> Favourites ({favourites.length})
    </Link>
<button
      onClick={() => window.history.back()}
      className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-purple-800 text-sm"
    >
      ← Back
    </button>
  </aside>
);
