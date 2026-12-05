describe('Example test', ()=> {

    // khai báo mock data giả lập
    const mockData = {
        Items: [
            { cat: 'phone', desc: 'Mock desc', id: 1, img: 'imgs/galaxy_s6.jpg',  price: 100.0, title: 'Mock Phone A' },
            { cat: 'phone', desc: 'Mock desc', id: 2, img: 'imgs/Lumia_1520.jpg', price: 200.0, title: 'Mock Phone B' },
            { cat: 'notebook', desc: 'Mock desc', id: 3, img: 'imgs/sony_vaio_5.jpg', price: 300.0, title: 'Mock Laptop C' },
        ],
        LastEvaluatedKey: { id: '3' },
    }
    const mockDataPage2 = {
        Items: [
            { cat: 'phone', desc: 'Mock desc', id: 1, img: 'imgs/galaxy_s7.jpg',  price: 100.0, title: 'Mock Phone D' },
            { cat: 'phone', desc: 'Mock desc', id: 2, img: 'imgs/Lumia_1521.jpg', price: 200.0, title: 'Mock Phone E' },
            { cat: 'notebook', desc: 'Mock desc', id: 3, img: 'imgs/sony_vaio_6.jpg', price: 300.0, title: 'Mock Laptop F' },
        ],
        LastEvaluatedKey: { id: '3' },
    }
    const mockDataView = {"cat":"phone","desc":"Mock desc","id":1,"img":"imgs/galaxy_s6.jpg","price":100.0,"title":"Mock Phone A"}

    // ===== Happy case =====
    it("DB-001| UI| Dashboard show correct items number", ()=> {

        cy.intercept("GET", "**/entries", {statusCode: 200, body: mockData}).as('getEntries')

        cy.visit("/")
        cy.wait('@getEntries')

        cy.get('#tbodyid .card').should('have.length', mockData.Items.length)
    })

    it("DB-002| UI| Dashboard show correct title of each item", ()=> {


        const expectedTitle = mockData.Items.map(i=> i.title)
        cy.intercept("GET", "**/entries", {statusCode : 200, body: mockData}).as("getEntries")
        
        cy.visit("/")
        cy.wait("@getEntries")
        cy.get('#tbodyid .card-title').should((title)=> {
            const actualTitle = [...title].map((el)=> el.innerText.trim())
            expect(actualTitle).to.deep.equal(expectedTitle)
        })
    })

    it("DB-003| UI| Dashboard show correct price of each item with $ format", ()=> {
        // mock data
        cy.intercept("GET", "**/entries", {statusCode: 200, body: mockData}).as("getEntries")
        
        // Mở giao diện
        cy.visit("/")
        cy.wait("@getEntries")

        const expectedPrice = mockData.Items.map(i=> "$" + i.price)

        // kiểm tra mock
        cy.get("#tbodyid .card-block h5").should((item)=> {
            const actualPrice = [...item].map((el)=> el.innerText.trim())
            expect(actualPrice).to.deep.equal(expectedPrice) 
        })
    })

    it("DB-004| UI| Dashboard show image of each item", ()=> {
        // mock data
        cy.intercept("GET", "**/entries", {statusCode: 200, body: mockData}).as("getEntries")

        // mở giao diện
        cy.visit("/")
        cy.wait("@getEntries")
        const expectedImgLink = mockData.Items.map(item => item.img)
        cy.get("#tbodyid img").should((item)=> {
            const imgLink = [...item].map(el=> el.getAttribute('src'))
            expect(imgLink).to.deep.equal(expectedImgLink)
        })
        
    })

    it("DB-005| UI| Click item title navigate to product detail page", ()=> {
        cy.intercept("GET", "**/entries", {statusCode: 200, body: mockData}).as("getEntries")
        cy.intercept("POST", "**/view", {statusCode:200, body: mockDataView }).as("getView")
        const selectedItem = mockData.Items.find(item=>item.title == "Mock Phone A")

        cy.visit("/")
        cy.wait("@getEntries")
        cy.getByRole("heading", {name: `${selectedItem.title}`}).click()

        // check navigation success
        cy.url().should('eq', `https://www.demoblaze.com/prod.html?idp_=${selectedItem.id}`)

        // check information corrected
        cy.wait("@getView").its("request.body").should("deep.include", {id: String(selectedItem.id)})
        cy.get(".name").should("have.text", mockDataView.title)
    })

    it("DB-006| UI| Filter by category show only items of that category", ()=> {
        const filterBy = "phone"
        const filterData = mockData.Items.filter(item => item.cat == filterBy)
        const filterBodyResponse = {Items: filterData}
        const category = "Phones"
        const expectedVisible = filterData.map(item => item.title)
        
        // mock api
        cy.intercept("GET", "**/entries", {body: mockData}).as("getEntries")
        cy.intercept("POST", "**/bycat", {body: filterBodyResponse}).as("getFilted")

        // action in UI
        cy.visit("/")
        cy.wait("@getEntries")
        cy.getByRole("link", {name: category}).click()

        // check để kiểm tra đã filter thành công 
        cy.wait("@getFilted").its("request.body").should("deep.include", {cat: filterBy})
        cy.get("#tbodyid .card-title").should(items => {
            const itemName = [...items].map(el=>el.innerText.trim())
            expect(itemName).to.deep.equal(expectedVisible)

        })
    })

    it("DB-007| UI| Click Next button show items of next page", ()=> {
        const expectedPagination = mockDataPage2.Items.map(item=> item.title)
        cy.intercept("GET", "**/entries", {statusCode: 200, body: mockData}).as("getEntries")
        cy.intercept("POST", "**/pagination", {statusCode: 200, body: mockDataPage2}).as("getEntriesPagination")
        
        cy.visit("/")
        cy.wait("@getEntries")

        cy.getByRole("button", {name: "Next"}).click()
        cy.url().should('eq','https://www.demoblaze.com/')
        
        cy.wait("@getEntriesPagination").its("request.body").should("deep.include", {"id":`${mockData.LastEvaluatedKey.id}`})
        cy.get("#tbodyid .card-title").should(items => {
            const itemsName = [...items].map((el)=> el.innerText.trim())
            expect(itemsName).to.deep.equal(expectedPagination)
        })
    })  

    // ===== Edge case =====
    it.skip("DB-008| UI| Dashboard show no item when API return empty list", ()=> {
        const BlankResponse = {Items: []}
        cy.intercept("GET", "**/entries", {statusCode: 200, body: BlankResponse}).as("getEntries")

        cy.visit("/")
        cy.wait("@getEntries")

        cy.get("#tbodyid .card-block").should("have.length", 0)
    })

    // ===== Error case =====
    it("DB-009| UI| Dashboard not crash when API return 500", ()=> {
        cy.intercept("GET", "**/entries", {statusCode: 500}).as("getEntries")
        cy.visit("/")

        cy.wait("@getEntries").its("response.statusCode").should("eq", 500)
        cy.get("#tbodyid").should("exist")
        cy.get("#tbodyid .card").should("have.length", 0)

    })
})
