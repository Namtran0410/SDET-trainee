describe('Contact', ()=> {

    // ===== Happy case =====
    it("CO-001| UI| Click Contact in navbar open contact form", ()=> {
        cy.visit("/")
        cy.getByRole("link", {name: "Contact"}).click()
        cy.get(".modal-content").should("be.visible")
        cy.get("#exampleModalLabel").should("have.text", "New message")
    })

    it("CO-002| UI| Send message with valid info show thanks alert and close the form", ()=> {
        // Bắt alert TRƯỚC khi nó xảy ra: stub ghi lại mọi lần alert được gọi
        const alertStub = cy.stub().as("alert")
        cy.on("window:alert", alertStub)

        cy.visit("/")
        cy.getByRole("link", {name: "Contact"}).click()

        // Mọi lệnh bên trong chỉ tìm trong modal Contact (trang có 4 modal)
        cy.get("#exampleModal").within(()=> {
            cy.get("#exampleModalLabel").should("have.text", "New message")

            // email field
            cy.contains("label", "Contact Email:").should("be.visible")
            cy.get("#recipient-email").clear().type("valid@email.com")

            // contact name field
            cy.contains("label", "Contact Name:").should("be.visible")
            cy.get("#recipient-name").clear().type("validName")

            // message field
            cy.contains("label", "Message:").should("be.visible")
            cy.get("#message-text").clear().type("validMessage")

            cy.contains("button", "Send message").click()
        })

        // Alert hiện đúng 1 lần với đúng nội dung
        cy.get("@alert").should("have.been.calledOnceWith", "Thanks for the message!!")

        // Form đã đóng
        cy.get("#exampleModal").should("not.be.visible")
    })

    it("CO-003| UI| Click Close on contact form close the form", ()=> {
        cy.visit("/")
        cy.getByRole("link", {name: "Contact"}).click()

        // Chờ modal mở XONG
        cy.get("#exampleModal").should("be.visible")
        cy.focused().should("have.id", "exampleModal")     // Bootstrap focus modal khi mở xong

        cy.get("#exampleModal .btn.btn-secondary").contains("Close").click()
        cy.get("#exampleModal").should("not.be.visible")
    })

    // ===== Validation case =====
})
