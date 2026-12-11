const { defineConfig } = require('cypress')
const path = require('path')

// Thư mục gốc repo (cha của config/)
const ROOT = path.resolve(__dirname, '..')

// Danh sách dự án → baseUrl
const projects = {
  demoblaze:  'https://www.demoblaze.com',
  phptravels: 'https://www.phptravels.net',
}

// Chọn dự án qua biến môi trường: PROJECT=phptravels npx cypress run
const project = process.env.PROJECT || 'demoblaze'
if (!projects[project]) {
  throw new Error(`PROJECT "${project}" không tồn tại. Chọn một trong: ${Object.keys(projects).join(', ')}`)
}

// Config nằm trong config/ nên Cypress lấy config/ làm gốc dự án.
// Cypress không nhận đường dẫn '../', nên mọi đường dẫn đều tính tuyệt đối từ ROOT
module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: { reportDir: path.join(ROOT, `reports/${project}/html`) },
  screenshotsFolder: path.join(ROOT, `reports/${project}/screenshots`),
  videosFolder: path.join(ROOT, `reports/${project}/videos`),
  e2e: {
    baseUrl: projects[project],
    specPattern: path.join(ROOT, `src/spec/**/*.cy.js`),
    fixturesFolder: path.join(ROOT, `src/data`),
    supportFile: path.join(ROOT, `src/support/e2e.js`),
    video: false,
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
      const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin')
      cypressGrepPlugin(config)

      // In toàn bộ step và console.log ra Terminal (kể cả khi test pass)
      require('cypress-terminal-report/src/installLogsPrinter')(on, {
        printLogsToConsole: 'always',
      })

      return config
    },
  },
})

