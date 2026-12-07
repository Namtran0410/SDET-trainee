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
})
