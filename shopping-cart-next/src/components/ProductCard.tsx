import { Product } from "@/types/product";

type Props = {
  product: Product;
  onAdd: () => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 group">

      {/* IMAGE */}
      <div className="w-full h-52 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="W-full h-48 object-conatin"
        />
      </div>

      {/* NAME */}
      <h2 className="mt-3 text-sm font-medium text-gray-800 line-clamp-2">
        {product.name}
      </h2>

      {/* CATEGORY */}
      <p className="text-xs text-gray-500">{product.category}</p>

      {/* RATING (Fake for now) */}
      <div className="flex items-center gap-1 mt-1">
        <span className="bg-green-600 text-white text-xs px-2 py-[2px] rounded">
          4.2 ★
        </span>
        <span className="text-xs text-gray-500">(1,200)</span>
      </div>

      {/* PRICE */}
      <div className="mt-2 flex items-center gap-2">
        <span className="text-lg font-semibold text-black">
          ₹{product.price}
        </span>
        <span className="text-sm text-gray-400 line-through">
          ₹{product.price + 500}
        </span>
      </div>

      {/* BUTTON */}
      <button
        onClick={onAdd}
        className="mt-3 w-full bg blue-600 hover:bg-blue-700 text-white py-2 rounded font-medium transition"
      >
        Add to Cart
      </button>
      <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
      </div>
    </div>
  );
}