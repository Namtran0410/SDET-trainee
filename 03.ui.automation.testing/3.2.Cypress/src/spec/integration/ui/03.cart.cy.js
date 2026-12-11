describe('Cart', () => {
    // ===== Happy case =====
    it("CT-001| UI| Cart show correct number of products", () => {
    })
    it("CT-002| UI| Cart show correct title and price of each product", () => {
    })
    it("CT-003| UI| Cart show correct total price", () => {
    })
    it("CT-004| UI| Click Delete send correct item id and remove product from cart", () => {
    })
    it("CT-005| UI| Total price is updated after delete a product", () => {
    })
    it("CT-006| UI| Click Place Order open order form", () => {
    })

    // ===== Edge case =====
    it("CT-007| UI| Cart show no product and empty total when cart is empty", () => {
    })

    // ===== Error case =====
    it("CT-008| UI| Cart not crash when API return 500", () => {
    })

    // ===== Drift guard =====
    it("CT-009| CONTRACT| Real API /viewcart match schema", () => {
    })
    it("CT-010| CONTRACT| Mock fixture viewcart.json match schema", () => {
    })
})
