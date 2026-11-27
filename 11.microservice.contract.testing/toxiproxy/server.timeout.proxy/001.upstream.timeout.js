const api = "http://127.0.0.1:8474";

// 0. Dọn trạng thái cũ
await fetch(`${api}/reset`, { method: "POST" });
await fetch(`${api}/proxies/quickpizza`, { method: "DELETE" });

// 1. Tạo proxy
await fetch(`${api}/proxies`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "quickpizza",
    listen: "0.0.0.0:23333",
    upstream: "quickpizza:3333",
  }),
});

try {
  // 2. Thêm toxic
  await fetch(`${api}/proxies/quickpizza/toxics`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "server_timeout",
      type: "timeout",
      stream: "upstream",            // tên file là upstream.timeout
      attributes: { timeout: 3000 },
    }),
  });

  // 3. Gọi API qua proxy
  await fetch("http://localhost:23333/api/pizza", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Token abcdef0123456789",
    },
    body: JSON.stringify({
      maxCaloriesPerSlice: 1000, mustBeVegetarian: false,
      excludedIngredients: [], excludedTools: [],
      maxNumberOfToppings: 5, minNumberOfToppings: 2, customName: "",
    }),
    signal: AbortSignal.timeout(2000),
  });
  console.log("FAIL: lẽ ra phải lỗi");
} catch (err) {
  console.log("Lỗi nhận được:", err.name, err.cause?.message ?? err.message);
} finally {
  // 4. Gỡ toxic
  await fetch(`${api}/proxies/quickpizza/toxics/server_timeout`, { method: "DELETE" });
}