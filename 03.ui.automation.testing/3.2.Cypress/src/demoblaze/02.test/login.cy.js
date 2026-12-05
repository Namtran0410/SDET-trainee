describe('Login', ()=> {

    // ===== Happy case =====
    it("LG-001| UI| Login send correct username and password to API", ()=> {

    })

    it("LG-002| UI| Login success show welcome message with username", ()=> {

    })

    it("LG-003| UI| Login success hide Log in and Sign up, show Log out", ()=> {

    })

    it("LG-004| UI| Click Log out show Log in and Sign up again", ()=> {

    })

    // ===== Validation case =====
    it("LG-005| UI| Login with empty username and password show required alert", ()=> {

    })

    // ===== Negative case =====
    it("LG-006| UI| Login with wrong password show wrong password alert", ()=> {

    })

    it("LG-007| UI| Login with not exist user show user not exist alert", ()=> {

    })

    // ===== Error case =====
    it("LG-008| UI| Login stay logged out when API return 500", ()=> {

    })

    // ===== Drift guard =====
    it("LG-009| CONTRACT| Real API /login match schema", ()=> {

    })

    it("LG-010| CONTRACT| Mock fixture login.json match schema", ()=> {

    })
})
