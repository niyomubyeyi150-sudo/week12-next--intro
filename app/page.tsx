
import { products } from "../Data/products";
import Product from "./components/Product";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-600">
            Welcome to our store
          </p>

          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Discover Our Products
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-gray-600">
            Explore our collection of electronics, accessories, computers,
            and fashion products.
          </p>
        </div>

        {/* Product Section */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              All Products
            </h2>

            <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
              {products.length} Products
            </span>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Product key={product.id} product={product} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
