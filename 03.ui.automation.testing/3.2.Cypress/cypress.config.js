const { defineConfig } = require('cypress')

// Danh sách dự án: tên thư mục trong src/ → baseUrl
const projects = {
  demoblaze:  'https://www.demoblaze.com',
  phptravels: 'https://www.phptravels.net',
}

// Chọn dự án qua biến môi trường: PROJECT=phptravels npx cypress run
const project = process.env.PROJECT || 'demoblaze'
if (!projects[project]) {
  throw new Error(`PROJECT "${project}" không tồn tại. Chọn một trong: ${Object.keys(projects).join(', ')}`)
}

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',            // ← chuyển RA NGOÀI e2e (theo README)
  reporterOptions: { reportDir: `reports/${project}/html` },
  screenshotsFolder: `reports/${project}/screenshots`,
  videosFolder: `reports/${project}/videos`,
  e2e: {
    baseUrl: projects[project],
    specPattern: `src/${project}/02.test/**/*.cy.js`,
    fixturesFolder: `src/${project}/00.infras/fixtures`,
    supportFile: `src/${project}/00.infras/support/e2e.js`,   // ← bật support file
    video: true,
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
      const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin')
      cypressGrepPlugin(config)
      return config                                     // ← bắt buộc khi có plugin sửa config
    },
  },
})
