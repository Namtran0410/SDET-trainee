describe('Place order', ()=> {

    // ===== Happy case =====
    it("PO-001| UI| Order form show correct total price", ()=> {

    })

    it("PO-002| UI| Purchase with valid info show confirmation with correct name, card and amount", ()=> {

    })

    it("PO-003| UI| Purchase success send request to clear cart", ()=> {

    })

    it("PO-004| UI| Click OK on confirmation navigate to home page", ()=> {

    })

    it("PO-005| UI| Click Close on order form close the form without purchase", ()=> {

    })

    // ===== Validation case =====
    it("PO-006| UI| Purchase without Name show required alert", ()=> {

    })

    it("PO-007| UI| Purchase without Credit card show required alert", ()=> {

    })

    it("PO-008| UI| Purchase with only Name and Credit card is allowed", ()=> {

    })

    // ===== Error case =====
    it("PO-009| UI| Purchase not show confirmation when API return 500", ()=> {

    })
})
