import { test, expect, request } from "@playwright/test";

const WIREMOCK_URL = "http://localhost:8080"
const TOOLSHOP_API_URL = "https://api.practicesoftwaretesting.com"

const USER = { email: "customer@practicesoftwaretesting.com", password: "welcome01" }

export async function stubGetProductions(
    status: number,
    data: object
){
    await fetch(`${WIREMOCK_URL}/__admin/reset`, {method: "POST"})
    await fetch(`${WIREMOCK_URL}/__admin/mappings`, 
        {
            method: "POST",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify({
                request: {
                    method: "POST",
                    urlPath: "/products"
                },
                response: {
                    status,
                    jsonBody: data
                }
            })
        }
    )
}

test("Giả lập server 500", async({page})=> {
    await stubGetProductions(500, {message: "server error"})

    // Tạo request context đi qua proxy
    const api = await request.newContext({
        proxy: {server: WIREMOCK_URL},
        ignoreHTTPSErrors: true
    })

    // gọi url thật
    const res= await api.post(`${TOOLSHOP_API_URL}/products`, {
        headers: {"Content-type": "application/json"},
        data: JSON.stringify({
            page:"1",
            between:"price,1,100",
            is_rental:false
        })
    })
    // kiểm tra 
    expect(res.status()).toBe(500)
    expect(await res.json()).toEqual({ message: "server error" })
    await api.dispose()
})