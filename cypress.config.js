const { defineConfig } = require("cypress");
const path = require('path');
const fs = require('fs-extra');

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
      on('before:run', () => {
        const outputPath = path.join(__dirname, 'cypress', 'output');
        console.log(`Removing ${outputPath} directory if exists from previous runs`);
        if (fs.existsSync(outputPath)) {
          fs.removeSync(outputPath);
        }
      });

      on('after:spec', (spec, results) => {
        if (results?.video) {
          const failed = results.tests.some((test) => test.state === 'failed');
          if (!failed) {
            fs.removeSync(results.video)
          }
        }
      })
    },
  },
});
