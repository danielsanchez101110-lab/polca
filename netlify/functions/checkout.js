const Stripe = require("stripe");
const catalog = require("../../products.json");

const json = (statusCode, body) => ({ statusCode, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "Método no permitido" });
  try {
    const { items } = JSON.parse(event.body || "{}");
    if (!Array.isArray(items) || !items.length || items.length > 30) return json(400, { error: "Carrito inválido" });

    // Los precios se toman SIEMPRE de products.json, nunca del navegador.
    const line_items = [];
    for (const it of items) {
      const p = catalog.items.find((x) => x.id === it.id);
      const qty = Number.isInteger(it.qty) ? it.qty : 0;
      if (!p || !p.price || !p.sizes.includes(String(it.size)) || qty < 1 || qty > 10) {
        return json(400, { error: "Producto, talla o cantidad inválidos" });
      }
      line_items.push({
        quantity: qty,
        price_data: {
          currency: catalog.currency,
          unit_amount: p.price, // CLP no tiene decimales
          product_data: { name: `${p.name} - Talla ${it.size}`, metadata: { product_id: p.id, size: String(it.size) } },
        },
      });
    }

    const shipping_options = catalog.shipping.map((s) => ({
      shipping_rate_data: {
        type: "fixed_amount",
        fixed_amount: { amount: s.amount, currency: catalog.currency },
        display_name: s.name,
        ...(s.min && s.max ? { delivery_estimate: { minimum: { unit: "business_day", value: s.min }, maximum: { unit: "business_day", value: s.max } } } : {}),
      },
    }));

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const base = process.env.SITE_URL || process.env.URL || event.headers.origin;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "es",
      line_items,
      shipping_options,
      shipping_address_collection: { allowed_countries: ["CL"] },
      phone_number_collection: { enabled: true },
      success_url: `${base}/?pago=ok`,
      cancel_url: `${base}/?pago=cancelado`,
    });
    return json(200, { url: session.url });
  } catch (err) {
    console.error(err);
    return json(500, { error: "No se pudo crear la sesión de pago" });
  }
};
