import { test, expect, APIRequestContext } from "@playwright/test";

const WIREMOCK_URL = "http://localhost:8080"
const TOOLSHOP_URL = "https://practicesoftwaretesting.com"

const USER = { email: "customer@practicesoftwaretesting.com", password: "welcome01" }

export async function stubLogin(
    status: number,
    body: object
){  
    await fetch(`${WIREMOCK_URL}/__admin/reset`, { method: "POST" })
    await fetch(`${WIREMOCK_URL}/__admin/mappings`, {
        method: "POST",
        headers: {"Content-type":"application/json"},
        body: JSON.stringify({
            request: {
                method: "POST",
                urlPath: "/users/login"
            },
            response: {
                status,
                headers: {"Content-type": "application/json"},
                jsonBody: body
            }
        })
    })
}

test("server error", async({request, page})=> {

    await stubLogin(500, {message: "Server Error"})

    await page.route("**/users/login", async(route)=> {
        const res = await route.fetch({url: `${WIREMOCK_URL}/users/login`})
        await route.fulfill({response: res})
    })
    // 3. Thao tác như người dùng thật
    await page.goto(`${TOOLSHOP_URL}/auth/login`)
    await page.locator("[data-test=email]").fill(USER.email)
    await page.locator("[data-test=password]").fill(USER.password)
    await page.locator("[data-test=login-submit]").click()

    // 4. Kiểm tra UI
    await expect(page.locator("[data-test=login-error]")).toHaveText("Login failed")
    await expect(page).toHaveURL(/\/auth\/login/)
})

