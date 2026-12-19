# Polca Zapatería: sitio con checkout Stripe

## Qué hay en la carpeta
- `index.html`: catálogo, carrito, textos legales.
- `products.json`: **precios, tallas y costos de envío** (único lugar donde se editan).
- `netlify/functions/checkout.js`: crea el pago en Stripe desde el servidor.
- `images/`: fotos de los productos.

## 1. Completa los precios
En `products.json`, cada producto con `"price": null` aparece como "Precio a confirmar" y no se puede comprar. Escribe el precio final en pesos, sin puntos (ejemplo: `"price": 89900`). Revisa también `sizes` (las tallas 35 a 40 son provisorias) y `listPrice` (precio antes del descuento).

## 2. Sube el proyecto a GitHub
1. En github.com crea un repositorio nuevo (privado está bien).
2. Sube todos los archivos de esta carpeta (botón "Add file" > "Upload files"), o usa git:
   `git init && git add . && git commit -m "Primera versión" && git branch -M main && git remote add origin URL_DE_TU_REPO && git push -u origin main`

## 3. Publica en Netlify
1. En app.netlify.com: "Add new site" > "Import an existing project" > GitHub > elige el repositorio.
2. No cambies nada en la configuración (ya viene en `netlify.toml`).
3. Antes de desplegar, en "Site configuration" > "Environment variables" agrega:
   - `STRIPE_SECRET_KEY` = tu clave secreta de Stripe (`sk_test_...` para probar).
4. Haz el deploy. Cada cambio que subas a GitHub se publica solo.

## 4. Prueba el pago
Con la clave `sk_test_...`, paga con la tarjeta 4242 4242 4242 4242, cualquier fecha futura y cualquier CVC. Revisa el pago en el panel de Stripe (modo de prueba).

## 5. Pasar a producción
1. Cambia `STRIPE_SECRET_KEY` por la clave `sk_live_...` y vuelve a desplegar.
2. En el panel de Stripe confirma que tu cuenta puede cobrar en CLP y revisa en qué moneda recibes los fondos (puede haber conversión y comisiones).
3. Opcional: en Netlify agrega `SITE_URL` con tu dominio definitivo (https://www.polcazapateria.store).

## Notas
- Nunca pegues la clave secreta en `index.html` ni la subas a GitHub.
- Para ver el correo de recibo de Stripe a tus clientes, actívalo en el panel de Stripe (Configuración > Correos electrónicos de clientes).
- Los pedidos aparecen en Stripe > Pagos; la talla va en el nombre de cada producto.
