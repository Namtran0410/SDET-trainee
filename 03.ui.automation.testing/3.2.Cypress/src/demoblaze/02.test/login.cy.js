import { loginStrategy } from "../04.setup/login.setup"
import { indexStrategy } from "../04.setup/index.setup"
describe('Login', ()=> {

    // ===== Happy case =====
    it("LG-001| UI| Login send correct username and password to API", ()=> {
        cy.intercept("POST", "**/login", (req)=> {
            
            req.reply({
                statusCode: 200,
                body: 
                    "Auth_token: mocked_token"
                
            })
        }).as("login")
        cy.visit("/")

        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear().type("fake-user")
        cy.get("#loginpassword").clear().type("fake-password")
        cy.get(".modal-footer button").contains("Log in").click()

        cy.wait("@login").its("request.body").should("deep.equal", {
            username: "fake-user",
            password: btoa("fake-password")
        })
    })

    it("LG-002| UI| Login success show welcome message with username", ()=> {
        const username = "fake-user"
        const password = "fake-password"
        const token = "mock-token"
        cy.intercept("POST", "**/login", (req)=> {
            req.reply({
                statusCode: 200,
                body: 
                    `Auth_token: ${token}`
            })
        }).as("login")

        cy.intercept("POST", "**/check", (req)=> {
            req.reply({
                statusCode:200,
                body: {Item: {username}}
            })
        }).as("check")

        // ui navigation
        cy.visit("/")

        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear().type(username)
        cy.get("#loginpassword").clear().type(password)
        cy.get(".modal-footer button").contains("Log in").click()
        
        cy.wait("@login")
        cy.wait("@check").its("request.body").should("deep.equal", { token })
        cy.get("#navbarExample ul li").contains(`Welcome ${username}`).should("be.visible")
    })

    it("LG-003| UI| Login success hide Log in and Sign up, show Log out", ()=> {
        const username = "fake-user"
        const password = "fake-password"
        const token = "mock-token"
        cy.intercept("POST", "**/login", (req)=> {
            req.reply({
                statusCode: 200,
                body: 
                    `Auth_token: ${token}`
            })
        }).as("login")

        cy.intercept("POST", "**/check", (req)=> {
            req.reply({
                statusCode:200,
                body: {Item: {username}}
            })
        }).as("check")
        
        // ui navigation
        cy.visit("/")

        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear().type(username)
        cy.get("#loginpassword").clear().type(password)
        cy.get(".modal-footer button").contains("Log in").click()
        
        cy.wait("@login")
        cy.wait("@check").its("request.body").should("deep.equal", { token })

        cy.get("#navbarExample ul li").contains("Log in").should("not.be.visible")   
        cy.get("#navbarExample ul li").contains("Log out").should('be.visible')
    })

    it("LG-004| UI| Click Log out show Log in and Sign up again", ()=> {
        const username = "fake-user"
        const password = "fake-password"
        const token = "mock-token"
        cy.intercept("POST", "**/login", (req)=> {
            req.reply({
                statusCode: 200,
                body: 
                    `Auth_token: ${token}`
            })
        }).as("login")

        cy.intercept("POST", "**/check", (req)=> {
            req.reply({
                statusCode:200,
                body: {Item: {username}}
            })
        }).as("check")
        
        /* ui navigation */
        cy.visit("/")

        // login
        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear().type(username)
        cy.get("#loginpassword").clear().type(password)
        cy.get(".modal-footer button").contains("Log in").click()
        
        cy.wait("@login")
        cy.wait("@check").its("request.body").should("deep.equal", { token })

        // log out
        cy.get("#navbarExample ul li").contains("Log out").click()
        cy.get("#navbarExample ul li").contains(`Welcome ${username}`).should("not.exist")   
    })

    // ===== Validation case =====
    it("LG-005| UI| Login with empty username and password show required alert", ()=> {
        cy.on("window:alert", text=> {
            expect(text).to.equal("Please fill out Username and Password.")
        })
        cy.visit("/")
        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear()
        cy.get("#loginpassword").clear()
        cy.get(".modal-footer button").contains("Log in").click()
    })

    // ===== Negative case =====
    it("LG-006| UI| Login with wrong password show wrong password alert", ()=> {
        cy.on("window:alert", text=> {
            expect(text).to.equal("Wrong password.")
        })
        cy.visit("/")
        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear().type("incorrect")
        cy.get("#loginpassword").clear().type("incorrectpw")
        cy.get(".modal-footer button").contains("Log in").click()
    })

    it("LG-007| UI| Login with not exist user show user not exist alert", ()=> {
        cy.on("window:alert", text=> {
            expect(text).to.equal("User does not exist.")
        })
        cy.visit("/")
        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear().type("incoasdsad21q3sadrrect")
        cy.get("#loginpassword").clear().type("incorrectpw")
        cy.get(".modal-footer button").contains("Log in").click()
    })

    // ===== Error case =====
    it("LG-008| UI| Login stay logged out when API return 500", ()=> {
        const username = "fake-user"
        const password = "fake-password"
        const token = "mock-token"
        cy.intercept("POST", "**/login", (req)=> {
            req.reply({
                statusCode: 500
            })
        }).as("login")

        cy.intercept("POST", "**/check", (req)=> {
            req.reply({
                body: {Item: {username}}
            })
        }).as("check")
        
        /* ui navigation */
        cy.visit("/")

        // login
        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear().type(username)
        cy.get("#loginpassword").clear().type(password)
        cy.get(".modal-footer button").contains("Log in").click()
        
        cy.wait("@login").its("response.statusCode").should("eq", 500)
        cy.get("#logInModal").should("be.visible")
        cy.getCookie("tokenp_").should("not.exist")

        cy.get("@check.all").should("have.length", 0)
        cy.get("#nameofuser").should("not.be.visible")
        cy.get("#logout2").should("not.be.visible")
    })

    // ===== Session =====
    const loginSession = ()=>{
        cy.intercept("POST", "**/signup").as("signup") 
        const username = `user_009_${Date.now()}`
        const password = "ThisIsPw"
        console.log({username, password})

        cy.once("window:alert", (text)=>{
            expect(text).to.equal("Sign up successful.")
        })

        // sign up
        cy.visit("/")
        cy.getByRole("link", {name: "Sign up"}).click()
        cy.get("#sign-username").clear().type(username)
        cy.get("#sign-password").clear().type(password)
        cy.get("#signInModal .modal-footer").contains("button", "Sign up").click()
        cy.wait("@signup").its("response.statusCode").should("eq", 200)

        // login
        cy.getByRole("link", {name: "Log in"}).click()
        cy.get("#loginusername").clear().type(username)
        cy.get("#loginpassword").clear().type(password)
        cy.get(".modal-footer button").contains("Log in").click()
        cy.get("#navbarExample ul li").contains(`Welcome ${username}`).should("be.visible")
    }       
    it("LG-009| SESSION| Login via UI is cached by cy.session and reused without showing login form again", ()=> {
        cy.session("login session", loginSession)
        cy.visit("/")
    })

    it("LG-010| SESSION-API| Login via API (cy.request) is cached by cy.session and user is logged in when visit page", ()=> {
        const username = `user_009_${Date.now()}`
        const password = "ThisIsPw"
        cy.session("login api", 
            () => indexStrategy
            .login
            .setupLoginStrategy("api", username, password))
        cy.visit("/")
    })

    it("LG-011| SESSION| Cached session is re-created when validate fails because token cookie is removed", ()=> {
        const username = `user_009_${Date.now()}`
        const password = "ThisIsPw"
        let setupCount = 0

        const createSession = () => cy.session(
            ["lg-011", username],
            () => {                                   // SETUP: chỉ chạy khi cần tạo/tạo lại
                setupCount++
                indexStrategy.login.setupLoginStrategy("api", username, password)
            },
            {
                validate: () => {                     // VALIDATE: chạy mỗi lần restore
                    cy.visit("/")
                    cy.get("#nameofuser").should("have.text", `Welcome ${username}`)
                }
            }
        )
        // lần 1: 
        createSession()
        cy.intercept({ method: "POST", url: "**/check", times: 1 }, { statusCode: 500 })

        // lần 2
        createSession()
        cy.then(() => expect(setupCount).to.eq(2))

        // login
        cy.visit("/")
        cy.get("#nameofuser").should("have.text", `Welcome ${username}`)
    })
})
