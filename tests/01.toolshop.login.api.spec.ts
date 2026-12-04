import { test, expect, APIRequestContext } from "@playwright/test";

const WIREMOCK_URL = "http://localhost:8080"
const TOOLSHOP_URL = "https://practicesoftwaretesting.com"

const USER = { email: "customer@practicesoftwaretesting.com", password: "welcome01" }

export async function stubLogin(
    status: number,
    body: object
){
    await fetch(`${WIREMOCK_URL}/__admin/reset`, {method: "POST"})
    await fetch(`${WIREMOCK_URL}/__admin/mappings`, {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({
            request: {
                method:"POST",
                urlPath: "/users/login"
            },
            response: {
                status,
                body
            }
        })
    })
}

test("login not found", async({request, page})=> {
    await stubLogin(401, {message: "Lỗi không tìm thấy trang"})

    await page.route("**/users/login", async(route)=> {
        const res = await route.fetch({
            url: `${WIREMOCK_URL}/users/login`,
        })
        await route.fulfill({response: res})
    })

    await request.post(`${TOOLSHOP_URL}/users/login`, {
        headers: {"Content-type":"application/json"},
        data: JSON.stringify({
            email: "customer@practicesoftwaretesting.com",
            password: "welcome01"
        })
    })
})
