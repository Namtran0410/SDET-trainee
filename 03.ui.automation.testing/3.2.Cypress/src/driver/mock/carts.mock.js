export class CartMock {
    viewCart(items, status){
        return cy.intercept(
            {
                method: "POST",
                url: "**/viewcart"
            },
            (req)=> {
                const products = items.map((prod, idx)=> ({
                 cookie: "mock_cookie",
                 id: `id_${idx}`,
                 prod_id: Number(idx)
                }))
                req.reply({
                    statusCode: status,
                    body: products
                })
            }
        ).as("viewcart")
    }
}