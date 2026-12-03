async function order() {
  const basket = {};

  for (const key of Object.keys(sessionStorage)) {
    basket[key] = sessionStorage.getItem(key);
  }

  console.log(basket);

  await fetch("http://127.0.0.1:8080/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(basket)
  });
}

