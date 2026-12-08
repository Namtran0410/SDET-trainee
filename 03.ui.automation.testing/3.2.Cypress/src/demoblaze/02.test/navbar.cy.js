describe('Navbar', ()=> {

    // ===== Happy case =====
    it("NV-001| UI| Click Home navigate to home page", ()=> {
        cy.visit("/cart.html")
        cy.get("#navbarExample ").contains("Home").click()
        cy.url().should("contain", "index.html")
    })

    it("NV-002| UI| Click Cart navigate to cart page", ()=> {
        cy.visit("/")
        cy.get("#navbarExample ").contains("Cart").click()
        cy.url().should("contain", "cart.html")
    })

    it("NV-003| UI| Click logo navigate to home page", ()=> {
        cy.visit("/cart.html")
        cy.get(".navbar-brand ").click()
        cy.url().should("contain", "index.html")
    })

    it("NV-004| UI| Click About us open video modal", ()=> {

    })

    it("NV-005| UI| Navbar show Log in and Sign up when not logged in", ()=> {

    })

    it("NV-006| UI| Navbar keep login state after reload page", ()=> {

    })
})
