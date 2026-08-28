const fetch = require('node-fetch'); // Next.js Polyfills global fetch so we can just use global fetch

(async () => {
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "fa9e9df1f1ff42594f403405e933fe4e"; // Ideally this matches the new store token too
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "bytamarajewels-store.myshopify.com";
  
  const query = `
    query {
      __type(name: "Product") {
        name
        fields {
          name
          description
          type {
            name
            kind
            ofType {
              name
              kind
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch(`https://${domain}/api/2026-01/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query })
    });

    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
  } catch(e) {
    console.error(e);
  }
})();
