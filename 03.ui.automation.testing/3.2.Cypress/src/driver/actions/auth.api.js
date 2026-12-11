export class ApiAuthentication {
    async signup(username, password){
        const res = await fetch(`${process.env.api_url}/signup`, {
            method: "POST",
            body: JSON.stringify(
                {
                    username, 
                    password: Buffer
                    .from(password)
                    .toString("base64")})
                }) 
        return res
    }
    async login(username, password) {
        const res = await fetch(`${process.env.api_url}/login`, {
            method: "POST",
            body: JSON.stringify({
                username, 
                password
            })
        })
        return res
    }
    async check(token){}
}