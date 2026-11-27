const api = "http://127.0.0.1:8474";

// 0. Dọn trạng thái cũ
await fetch(`${api}/reset`, { method: "POST" });
await fetch(`${api}/proxies/quickpizza`, { method: "DELETE" });

// 1. Thiết lập server 
await fetch(`${api}/proxies`, {
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify({
        name: "quickpizza",
        listen: "0.0.0.0:23333",
        upstream: "quickpizza:3333"
    })
})

// 2. Thiết kế toxic
await fetch(`${api}/proxies/quickpizza/toxics`, {
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify({
        type: "latency",
        stream: "downstream",
        attributes: {
            latency: 5000,
            jiter: 0
        }
    })
})

//3. gọi api ảo 
const start = Date.now()
const res = await fetch("http://localhost:23333/api/pizza", {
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
    signal: AbortSignal.timeout(5100),
});
console.log(`status: ${res.status}, ${Date.now() - start }`)