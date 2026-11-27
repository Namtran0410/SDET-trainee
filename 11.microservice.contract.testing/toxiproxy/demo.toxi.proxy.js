const api_toxi = "http://127.0.0.1:8474" //tạo proxi, thêm, xóa

// Tạo proxy
await fetch(`${api_toxi}/proxies`, {
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify({
        name: "quickpizza",
        listen: "0.0.0.0:23333", //cổng app kết nối
        upstream: "quickpizza:3333"
    })

})

// khai báo lỗi timeout
await fetch(`${api_toxi}/proxies/quickpizza/toxics`, {
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify({
        name: "server_timeout",
        type: "timeout",
        attributes: {timeout: 0}
    })
})

const res = await fetch("http://localhost:23333/api/pizza", {
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify({
        maxCaloriesPerSlice: 1000, mustBeVegetarian: false,
        excludedIngredients: [], excludedTools: [],
        maxNumberOfToppings: 5, minNumberOfToppings: 2, customName: "",
    }),
    signal: AbortSignal.timeout(3000),
})