export class ProductMock {
    // mock in home : entries
    entries(items, status){
        return cy.intercept(
            {
                method: "GET",
                url: "**/entries"
            },
            (req)=> {
                req.reply({
                    statusCode: status,
                    body: {Items: items, LastEvaluatedKey: items.length}
                })
            }
        ).as("entries")
    }

    view(items, status) {
        return cy.intercept(
            {
                method: "GET",
                url: "**/view"
            },
            (req) => {
                const product = items.find(item => item.id === req.body.id)
                req.reply({
                    statusCode: status,
                    body: {id: String(product.id)}
                })
            }
        ).as("view")
    }
}

