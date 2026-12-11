
import type { Product as ProductType } from "../../types/product";

type ProductProps = {
  product: ProductType;
};

export default function Product({ product }: ProductProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <div className="h-56 w-full overflow-hidden bg-gray-100">
      <img
       src={product.image}
       alt={product.name}
       className="h-full w-full object-cover object-center transition duration-500 hover:scale-105"
      />
      </div>

      {/* Product Information */}
      <div className="space-y-3 p-5">
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
          {product.category}
        </p>

        <h2 className="text-lg font-bold text-gray-900">
          {product.name}
        </h2>

        <p className="text-xl font-bold text-gray-800">
          {product.price.toLocaleString()} RWF
        </p>

        <p
          className={`text-sm font-semibold ${
            product.inStock ? "text-green-600" : "text-red-600"
          }`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </p>
      </div>
    </div>
  );
}
