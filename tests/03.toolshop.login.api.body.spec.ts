import {test, expect, request} from "playwright/test"

const WIREMOCK_URL = "http://localhost:8080"
const TOOLSHOP_API_URL = "https://api.practicesoftwaretesting.com"

const USER = { email: "customer@practicesoftwaretesting.com", password: "welcome01" }

// tạo stub
export async function stubLoginRule(
    stubRequest: object,
    stubResponse: object
){
    await fetch(`${WIREMOCK_URL}/__admin/reset`, {method: "POST"})
    await fetch(`${WIREMOCK_URL}/__admin/mappings`, {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({
            request: stubRequest,
            response: stubResponse
        })
    })
}

test("@03-001 | Wiremock Login succesful", async({})=> {
    // thiết lập stub
    const stubRequest = {method: "POST", urlPath: "/users/login"}
    const stubResponse = {status: 200, jsonBody: {
            access_token: "fake_token",
            token_type: "bearer",
            expires_in: 300
        }}
    await stubLoginRule(
        stubRequest,
        stubResponse
    )
    // tạo proxy, req nào dùng api thì sẽ phải đi qua proxy này
    const api = await request.newContext({
        proxy: {server: WIREMOCK_URL},
        ignoreHTTPSErrors: true
    })

    // gọi request thật
    const res = await api.post(`${TOOLSHOP_API_URL}/users/login`, {
        headers: {"Content-type": "application/json"},
        data: JSON.stringify({
            email:"customer@practicesoftwaretesting.com",
            password: "welcome01",
        })
    })

    const data = await res.json()
    expect(res.status()).toEqual(stubResponse.status)
    expect(data).toEqual(stubResponse.jsonBody)

})

test("@03-002 | Wiremock login incorrect", async({})=> {
    // tạo stub
    const stubRequest = {method: "POST", urlPath: "/users/login"}
    const stubResponse = {status: 423, jsonBody: {
            error: "Account locked"
        }}
    await stubLoginRule(stubRequest, stubResponse)
    
    // tạo proxy
    const api = await request.newContext({
        proxy: {server: `${WIREMOCK_URL}`},
        ignoreHTTPSErrors: true
    })

    // gọi api thật
    const res = await api.post(`${TOOLSHOP_API_URL}/users/login`, {
        headers: {"Content-type": "application/json"},
        data: JSON.stringify({
            email:"customer@practicesoftwaretesting.com",
            password: "welcome01",
        })
    })

    const data = await res.json()
    expect(res.status()).toEqual(stubResponse.status)
    expect(data).toEqual(stubResponse.jsonBody)
})