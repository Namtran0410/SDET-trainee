describe('Cart', ()=> {
    const mockData = {
        Items: [
            { cat: 'phone', desc: 'Mock desc', id: 1, img: 'imgs/galaxy_s6.jpg',  price: 100.0, title: 'Mock Phone A' },
            { cat: 'phone', desc: 'Mock desc', id: 2, img: 'imgs/Lumia_1520.jpg', price: 200.0, title: 'Mock Phone B' },
            { cat: 'notebook', desc: 'Mock desc', id: 3, img: 'imgs/sony_vaio_5.jpg', price: 300.0, title: 'Mock Laptop C' },
        ],
        LastEvaluatedKey: { id: '3' },
    }
    // ===== Happy case =====
    it("CT-001| UI| Cart show correct number of products", ()=> {
        const cartProducts = mockData.Items.slice(0,2)
        cy.intercept("POST", "**/viewcart", {
            body: {
                Items: cartProducts.map((p, i)=> ({cookie: "mock", id: `card-${i}`, prod_id: p.id}))
            }
        }).as("getCart")

        cy.intercept("POST", "**/view", (req)=> {
            const product = cartProducts.find(p=> p.id === Number(req.body.id))
            req.reply({body: product})
        }).as("getView")

        cy.visit('/cart.html')
        cy.wait("@getCart")
        cy.wait(["@getView", "@getView"])

        // kiểm tra đã hiện đủ 2 products
        cy.get("#tbodyid tr").should("have.length", cartProducts.length)
    })

    it("CT-002| UI| Cart show correct title and price of each product", ()=> {
        const cartProducts= mockData.Items.slice(0,3)
        
        cy.intercept("POST", "**/viewcart", (req)=> {
            const product = cartProducts.map((p, i)=> ({cookie: "mock", id: `card-${i}`, prod_id: p.id}))
            const data = {Items: product}

            req.reply({body: data})
        }).as("getCart")

        cy.intercept("POST", "**/view", (req)=>{
            req.reply({body: mockData.Items.find(item=> item.id == req.body.id )})
        }).as("getView")

        cy.visit("/cart.html")
        cy.wait("@getCart")
        cy.wait(["@getView","@getView","@getView"])
        cy.get("#tbodyid tr").should("have.length", cartProducts.length)
        mockData.Items.forEach(item=> {
            cy.contains("#tbodyid tr", item.title).should("contain", item.price)
        })
    })

    it("CT-003| UI| Cart show correct total price", ()=> {
        const cartProducts = mockData.Items.slice(0,2)

        // intercept
        cy.intercept("POST", "**/viewcart", (req)=> {
            const products = cartProducts.map((item, index)=> ({cookie: "mock", id: `card-${index}`, prod_id: item.id}))
            req.reply({
                statusCode: 200,
                body: {Items: products}
            })
        }).as("getCart")
        cy.intercept("POST", "**/view", (req)=> {
            req.reply({
                statusCode: 200,
                body: cartProducts.find(item=> item.id == req.body.id)
            })
        }).as("getView")

        cy.visit("/cart.html")
        cy.wait("@getCart")
        cy.wait(["@getView","@getView"])

        // check
        const total= cartProducts.reduce((acc, cur)=> acc + cur.price, 0)
        console.log(total)
        cy.get("#totalp").should("have.text", String(total))

    })

    it("CT-004| UI| Click Delete send correct item id and remove product from cart", ()=> {
        const products = mockData.Items.slice(0,2)
        const deletedProduct = products.find(item => item.title == "Mock Phone A")
        const deletedId = `card-0`
        let cartItems = products.map((p, i) => ({ cookie: "mock", id: `card-${i}`, prod_id: p.id }))

        // intercept
        cy.intercept("POST", "**/viewcart", (req)=> {
            const product = cartItems
            req.reply({
                statusCode: 200,
                body: {Items: product}
            })
        }).as('getCard')

        cy.intercept("POST", "**/view", (req)=>{
            req.reply({
                statusCode: 200,
                body: products.find(item => item.id == req.body.id)
            })
        }).as('getView')

        cy.intercept("POST", "**/deleteitem", (req)=>{
            req.reply({
                statusCode: 200,
                body: { errorMessage: "Not found." }
            })
            cartItems = cartItems.filter(item=> item.id != deletedId)
        }).as('getDelete')

        cy.visit("/cart.html")
        cy.wait("@getCard")
        cy.wait(["@getView","@getView"])
        
        cy.contains("#tbodyid tr", deletedProduct.title).contains("a", "Delete").click()
        cy.wait("@getDelete")

        cy.contains("#tbodyid tr", "Mock Phone B").should("be.visible")
        cy.contains("#tbodyid tr", "Mock Phone A").should("not.exist")
    })

    it("CT-005| UI| Total price is updated after delete a product", ()=> {
        const products = mockData.Items.slice(0,2)
        const deletedProduct = products.find(item => item.title == "Mock Phone A")
        const deletedId = `card-0`
        let cartItems = products.map((p, i) => ({ cookie: "mock", id: `card-${i}`, prod_id: p.id }))

        // intercept
        cy.intercept("POST", "**/viewcart", (req)=> {
            const product = cartItems
            req.reply({
                statusCode: 200,
                body: {Items: product}
            })
        }).as('getCard')

        cy.intercept("POST", "**/view", (req)=>{
            req.reply({
                statusCode: 200,
                body: products.find(item => item.id == req.body.id)
            })
        }).as('getView')

        cy.intercept("POST", "**/deleteitem", (req)=>{
            req.reply({
                statusCode: 200,
                body: { errorMessage: "Not found." }
            })
            cartItems = cartItems.filter(item=> item.id != deletedId)
        }).as('getDelete')

        cy.visit("/cart.html")
        cy.wait("@getCard")
        cy.wait(["@getView","@getView"])
        
        cy.contains("#tbodyid tr", deletedProduct.title).contains("a", "Delete").click()
        cy.wait("@getDelete")

        cy.contains("#tbodyid tr", "Mock Phone B").should("be.visible")
        cy.contains("#tbodyid tr", "Mock Phone A").should("not.exist")
        const itemRemain = products.filter(item => item.id !== deletedProduct.id)   // so id sản phẩm với id sản phẩm
        const totalRemain = itemRemain.reduce((acc, cur)=> acc + cur.price, 0)
        cy.get("#totalp").should("have.text", String(totalRemain))
    })

    it("CT-006| UI| Click Place Order open order form", ()=> {
        const products = mockData.Items.slice(2)
        
        // intercept
        cy.intercept("POST", "**/viewcart", (req)=>{
            // cần trả về 1 object dạng Items: object
            const product = products.map((item, index) =>({
                cookie: "mock",
                id: `cart-${index+1}`,
                prod_id: item.id
            }))
            req.reply({
                statusCode: 200,
                body: {Items: product}
            })
        }).as("viewCart")

        cy.intercept("POST","**/view", (req)=> {
            // cần trả về 2 api có cùng format nhưng khác nhau id có dạng {id: number}
            req.reply({
                statusCode: 200,
                body: products.find(item=> item.id == req.body.id)
            })
        }).as("view")

        // check cart visible
        cy.visit("/cart.html")
        cy.wait("@viewCart").its("response.statusCode").should("eq", 200)
        cy.wait("@view").its("response.statusCode").should("eq", 200)

        cy.contains("#tbodyid tr", "Mock Laptop C").should("be.visible")

        // click on place order and check 
        cy.getByRole("button", {name: "Place Order"}).click()
        cy.get("#orderModal").should("be.visible")
        cy.get("#orderModalLabel").should("have.text", "Place order")
    })
    })

    // ===== Edge case =====
    it("CT-007| UI| Cart show no product and empty total when cart is empty", ()=> {
        const products = []

        // intercept
        cy.intercept("POST", "/viewcart", (req)=>{
            req.reply({
                statusCode: 200,
                body: {Items: products}
            })
        }).as("viewCart")

        cy.visit("/cart.html")
        cy.wait("@viewCart").its("response.statusCode").should("eq", 200)
        cy.get("#tbodyid tr").should((els)=>{
            expect(els.length).to.equal(0)
        })
    })

    // ===== Error case =====
    it("CT-008| UI| Cart not crash when API return 500", ()=> {
        // intercept
        cy.intercept("POST", "**/viewcart", (req)=> {
            req.reply({
                statusCode: 500,
                body: {error: "server error"}
            })
        }).as("viewCart")

        cy.visit("/cart.html")
        cy.wait("@viewCart").its("response.statusCode").should("eq", 500)
        cy.wait(5000)
        
    })

    // ===== Drift guard =====
    it("CT-009| CONTRACT| Real API /viewcart match schema", ()=> {

    })

    it("CT-010| CONTRACT| Mock fixture viewcart.json match schema", ()=> {

    })
