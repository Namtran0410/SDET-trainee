import {test, expect, request} from "@playwright/test"

const TOOLSHOP_URL = "https://practicesoftwaretesting.com"

const USER = { email: "customer1@practicesoftwaretesting.com", password: "welcome01" }

test("@04-001 | server eror via route", async({page})=> {
    // chặn qua route
    await page.route("**/users/login", async(route)=>{
        const res = await route.fetch()
        await route.fulfill({
            status: 500,
            contentType: "application/json",
            body: JSON.stringify({ error: "Server errorssss" }) 

        })
    })

    // giả lập đường thật 
    // 3. Thao tác như người dùng thật
    await page.goto(`${TOOLSHOP_URL}/auth/login`)
    await page.locator("[data-test=email]").fill(USER.email)
    await page.locator("[data-test=password]").fill(USER.password)
    await page.locator("[data-test=login-submit]").click()
})

test("@04-002 | server eror via route", async({page})=> {
    // chặn qua route
    await page.route("**/users/login", async(route)=>{
        const res = await route.fetch()
        await route.fulfill({
            status: 500,
            contentType: "application/json",
            body: JSON.stringify({ error: "Server errorssss" }) 

        })
    })

    // giả lập đường thật 
    // 3. Thao tác như người dùng thật
    await page.goto(`${TOOLSHOP_URL}/auth/login`)
    await page.locator("[data-test=email]").fill(USER.email)
    await page.locator("[data-test=password]").fill(USER.password)
    await page.locator("[data-test=login-submit]").click()
})

test("@04-003| fulfill | create login success", async({page})=> {
    await page.route("**/users/login", async(route)=> {
        await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify({
                access_token: "fake_token",
                token_type: "bearer",
                expires_in: 300
            })            
        })
    })
    await page.goto(`${TOOLSHOP_URL}/auth/login`)
    await page.locator("[data-test=email]").fill(USER.email)
    await page.locator("[data-test=password]").fill(USER.password)
    await page.locator("[data-test=login-submit]").click()
    await page.waitForTimeout(4000)
})

test("@04-004| abort | request not success - timeout", async({page})=> {
    await page.route(`**/users/login`, async(route)=> {
        await route.abort("timedout")
    })
    await page.goto(`${TOOLSHOP_URL}/auth/login`)
    await page.locator("[data-test=email]").fill(USER.email)
    await page.locator("[data-test=password]").fill(USER.password)

    const failed = page.waitForEvent("requestfailed", r => r.url().includes("/users/login"))
    await page.locator("[data-test=login-submit]").click()

    const req = await failed
    expect(req.failure()?.errorText).toContain("ERR_TIMED_OUT")
})

test("@04-005| abort | request not success - failed", async({page})=> {
    await page.route(`**/users/login`, async(route)=> {
        await route.abort("failed")
    })

    await page.goto(`${TOOLSHOP_URL}/auth/login`)
    await page.locator("[data-test=email]").fill(USER.email)
    await page.locator("[data-test=password]").fill(USER.password)

    const failed = page.waitForEvent("requestfailed", r=> r.url().includes("users/login"))
    await page.locator("[data-test=login-submit]").click()
    
    const req = await failed
    expect(req.failure()?.errorText).toContain("ERR_FAILED")
})

test("@04-006| abort | request not success - connectionrefused", async({page})=> {
    await page.route(`**/users/login`, async(route)=> {
        await route.abort("connectionrefused")
    })

    await page.goto(`${TOOLSHOP_URL}/auth/login`)
    await page.locator("[data-test=email]").fill(USER.email)
    await page.locator("[data-test=password]").fill(USER.password)

    const failed = page.waitForEvent("requestfailed", r=> r.url().includes("/users/login"))
    await page.locator("[data-test=login-submit]").click()
    
    const req = await failed
    expect(req.failure()?.errorText).toContain("ERR_CONNECTION_REFUSED") 
    await page.waitForTimeout(5000)
})

test("@04-007 | latency", async({page})=> {
    await page.route("**/users/login", async(route)=> {
        const start = Date.now()
        await new Promise(resolve => setTimeout(resolve, 3000))
        console.log("delay:", Date.now() - start, "ms")
        await route.fetch()   
        await route.fulfill({
            status: 500,
            contentType: "application/json",
            body: JSON.stringify({
                error: "Mock latency testing"
            })
        })
    })
    
    await page.goto(`${TOOLSHOP_URL}/auth/login`)
    await page.locator("[data-test=email]").fill(USER.email)
    await page.locator("[data-test=password]").fill(USER.password)
    await page.locator("[data-test=login-submit]").click()
    console.log(Date.now())
    await expect(page.locator("[data-test=login-error]")).toHaveText("Mock latency testing", { timeout: 10_000 })

} )