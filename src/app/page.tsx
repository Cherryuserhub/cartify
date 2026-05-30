"use client";

import { useState, useEffect } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";    
import { Product } from "@/types/product";

type CartItem = Product & { quantity: number };

export default function Home() {
  // ✅ Load cart from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);
  const [category, setCategory] = useState("");
  const categories = ["electronics", "fashion", "home"];
  const [wishlist, setWishlist] = useState<number[]>(() => {
  if (typeof window !== "undefined") {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  }
  return [];
});
  // ✅ Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}, [wishlist]);

useEffect(() => {
  setMounted(true);
}, []);

  // ✅ Add to cart
  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id);

    let updatedCart: CartItem[];

    if (existing) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(updatedCart);
    setIsCartOpen(true);
    setShowToast(true);

    setTimeout(() => setShowToast(false), 2000);
  };

  // ✅ Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ Update quantity
  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // ✅ Remove item
  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (id: number) => {
  if (wishlist.includes(id)) {
    setWishlist(wishlist.filter((item) => item !== id));
  } else {
    setWishlist([...wishlist, id]);
  }
};
  return (
    <main className="min-h-screen bg-gray-100 px-4">

      {/* HEADER */}
      <div className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
  <h1 className="text-2xl font-bold text-blue-600">Cartify</h1>

  <div
    className="relative cursor-pointer text-2xl"
    onClick={() => setIsCartOpen(true)}
  >
    🛒
    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-[2px] rounded-full">
    {mounted
  ? cart.reduce((sum, item) => sum + item.quantity, 0)
  : 0}
    </span>
  </div>
</div>

      {/* TOTAL */}
      <div className="text-center py-4 bg-gray-50 shadow-sm">
        <p className="text-lg font-semibold text-gray-800">
          Total: ₹{total}
        </p>
      </div>

      {/* PRODUCTS */}

{/* SEARCH + FILTER */}

<div className="max-w-7xl mx-auto px-4 mt-6 flex flex-col sm:flex-row gap-4">

  {/* SEARCH BAR */}
  <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="flex-1 p-3 rounded-lg border-2 border-black bg-white text-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
  />

  {/* CATEGORY FILTER */}
  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="flex-1 p-3 rounded-lg border border-gray-300 bg-white text-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
  >
    <option value="">All Categories</option>
    <option value="fashion">Fashion</option>
    <option value="electronics">Electronics</option>
    <option value="home">Home</option>
  </select>

</div>

<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
  {products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      category ? p.category === category : true
    )
    .map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        onAdd={() => addToCart(product)}
        isWishlisted={wishlist.includes(product.id)}
        onWishlist={() => toggleWishlist(product.id)}
      />
    ))}
</div>
{categories.map((cat) => {
  const filteredProducts = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => p.category === cat);

  if (filteredProducts.length === 0) return null;

  return (
    <div key={cat} className="mb-10">
      
      {/* Category Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4 capitalize border-b pb-2">
        {cat}
      </h2>

      {/* Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={() => addToCart(product)}
            isWishlisted={wishlist.includes(product.id)}
            onWishlist={() => toggleWishlist(product.id)}
          />
        ))}
      </div>
    </div>
  );
})}

      {/* OVERLAY */}
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-transparent z-40"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* CART */}
      {isCartOpen && (
        <div className="fixed top-0 right-0 w-96 h-full bg-gray-50 shadow-2xl p-6 z-50 overflow-y-auto">

          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h2 className="text-2xl font-bold text-black">
           Your Cart
            </h2>
          <button
         onClick={() => setIsCartOpen(false)}
         className="text-2xl text-black hover:text-red-500"
        >
        ✕
        </button>
          </div>

          {cart.length === 0 ? (
            <p className="text-gray-700 text-center mt-10 text-lg">
              Your cart is empty.
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 mb-6 border-b pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-contain bg-gray-100 p-1 rounded"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">
                      {item.name}
                    </p>

                    <p className="text-green-600 font-semibold mt-1">
                      ₹{item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="w-8 h-8 border border-gray-400 bg-white text-black rounded-full hover:bg-gray-200 flex items-center justify-center font-bold shadow-sm"
                      >
                        -
                      </button>

                      <span className="font-semibold text-black">
                       {item.quantity}
                         </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="w-8 h-8 border border-gray-400 bg-white text-black rounded-full hover:bg-gray-200 flex items-center justify-center font-bold shadow-sm"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 text-xs hover:underline ml-auto"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* SUBTOTAL */}
              <div className="mt-6 pt-4 border-t flex justify-between text-black text-lg font-bold">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
            </>
          )}
        </div>
      )}

      {/* TOAST */}
      {showToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          Item added to cart!
        </div>
      )}
    </main>
  );
}