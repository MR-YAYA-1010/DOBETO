export async function GET() {
  const backendUrl = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";

  try {
    const response = await fetch(
      `${backendUrl.replace(/\/$/, "")}/products`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      },
    );

    if (!response.ok) {
      throw new Error("Products request failed");
    }

    const products = await response.json();

    if (!Array.isArray(products)) {
      throw new Error("Unexpected products response");
    }

    return Response.json(products, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json(
      { detail: "Products are temporarily unavailable." },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}