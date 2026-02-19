const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/output/reports/split',
    overwrite: false,
    html: false,
    json: true,
    reportFileName: 'cypress-reports-[name]'
  },
  screenshotsFolder: 'cypress/output/screenshots',
  video: true,
  videosFolder: 'cypress/output/videos',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
