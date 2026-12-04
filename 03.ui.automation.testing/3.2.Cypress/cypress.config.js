const { defineConfig } = require('cypress')

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',            // ← chuyển RA NGOÀI e2e (theo README)
  e2e: {
    baseUrl: 'https://www.demoblaze.com',
    specPattern: 'cypress/02.test/**/*.cy.js',
    fixturesFolder: 'cypress/00.infras/fixtures',
    supportFile: 'cypress/00.infras/support/e2e.js',   // ← bật support file
    video: true,
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
      const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin')
      cypressGrepPlugin(config)
      return config                                     // ← bắt buộc khi có plugin sửa config
    },
  },
})