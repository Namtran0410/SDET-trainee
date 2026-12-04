const wiremock_url = "http://localhost:8080"


export async function stubLogin(
    status: number,
    message: string,
    delay: number
){
    await fetch(`${wiremock_url}/__admin/reset`, {method: "POST"})

    await fetch(`${wiremock_url}/__admin/mappings`, {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({
            request: {
                method: 'POST',
                urlPath: '/api/login'
            },
            response: {
                status: status,
                headers: {"Content-type": "application/json"},
                jsonBody: {message: message}
            }
        })
    })
}