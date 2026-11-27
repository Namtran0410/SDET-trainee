const api = "http://127.0.0.1:8474";

// 0. Dọn trạng thái cũ
const proxies = await (await fetch(`${api}/proxies`)).json();
for (const name of Object.keys(proxies)) {
  await fetch(`${api}/proxies/${name}`, { method: "DELETE" });
}
await fetch(`${api}/proxies`, {
    method: "POST",
    headers: {"Content-type":"application/json"},
    body: JSON.stringify({
        name: "peer-server",
        listen: "0.0.0.0:23333",
        upstream: "quickpizza:3333"
    })
})

await fetch(`${api}/proxies/peer-server/toxics`, {
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify({
        type: "reset_peer",
        stream: "downstream",
        attributes: {timeout: 1000}
    })
})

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
    signal: AbortSignal.timeout(4000),
});

console.log(`status: ${res.status}`)