"use client";

import { useEffect, useState } from "react";

type Product = {
  prod_id: number;
  product_name: string;
  price: string;
  stock: number;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch("/api/products", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Products request failed");
        }

        const data: Product[] = await response.json();
        setProducts(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("We couldn't load the products. Please refresh to try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadProducts();

    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <h1 className="text-3xl font-bold tracking-tight">DoBeto</h1>
        </div>
      </header>

      <section
        aria-labelledby="products-heading"
        className="mx-auto max-w-6xl px-6 py-10"
      >
        <h2 id="products-heading" className="text-2xl font-semibold">
          Products
        </h2>

        {loading && (
          <p role="status" className="mt-6 text-slate-600">
            Loading products...
          </p>
        )}

        {error && (
          <p role="alert" className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="mt-6 text-slate-600">
            No products are available yet.
          </p>
        )}

        {!loading && !error && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.prod_id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-lg font-semibold">
                  {product.product_name}
                </h3>

                <p className="mt-4 text-2xl font-bold">
                  <span className="sr-only">Price </span>
                  EGP {product.price}
                </p>

                <p className="mt-3 text-sm text-slate-600">
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of stock"}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}