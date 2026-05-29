type Props = {
  product: any;
  onAdd: () => void;
  isWishlisted: boolean;
  onWishlist: () => void;
};

export default function ProductCard({
  product,
  onAdd,
  isWishlisted,
  onWishlist,
}: Props) {
  return (
    <div className="relative bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col">

      {/* DISCOUNT BADGE */}
      <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
        {product.discount}
      </div>

      {/* WISHLIST BUTTON */}
      <button
        onClick={onWishlist}
        className={`absolute top-2 right-2 text-2xl transition ${
          isWishlisted ? "text-red-500" : "text-gray-400"
        }`}
      >
        ♥
      </button>

      {/* IMAGE */}
      <div className="h-40 flex items-center justify-center bg-gray-100 rounded-lg mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="h-full object-contain"
        />
      </div>

      {/* NAME */}
      <p className="text-sm font-medium text-gray-800 line-clamp-2">
        {product.name}
      </p>

      {/* RATING */}
      <div className="flex items-center text-yellow-500 text-sm mt-1">
        ⭐ {product.rating}
      </div>

      {/* PRICE */}
      <p className="text-lg font-bold text-gray-900 mt-1">
        ₹{product.price}
      </p>

      {/* BUTTON */}
      <button
        onClick={onAdd}
        className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded-lg font-medium transition active:scale-95"
      >
        Add to Cart
      </button>

    </div>
  );
}