// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

const addContext = require('mochawesome/addContext');

function sanitizeFilename(name) {
    return name
        .replace(/[<>:"/\\|?*]/g, '')
        .replace(/\s+/g, '_')
        .replace(/,+/g, '_')
        .replace(/_{2,}/g, '_');
}

Cypress.on('test:after:run', (test, runnable) => {
    if (test.state !== 'failed') return;

    const specPath =
        runnable.invocationDetails?.file || Cypress.spec.relative || '';
    const specFileName = specPath.split('/').pop(); // e.g. bulk-select.cy.js

    // Final report will look in:
    //   .../finalreport/resources/<specFileName>/...
    const screenshotsBase = `resources/${specFileName}`;
    const videosBase = `resources/videos`;

    // 🔹 Build full title path, same as Cypress uses for screenshot filenames
    // e.g. ["Bulk Select", "Portals user with readwrite collections",
    //       "Adds multiple files to a Collection using bulk select"]
    //  -> "Bulk Select -- Portals user with readwrite collections -- Adds multiple files..."
    const titlePath =
        typeof runnable.titlePath === 'function'
            ? runnable.titlePath()
            : typeof test.titlePath === 'function'
                ? test.titlePath()
                : [test.title];

    const fullTitle = titlePath.join(' -- ');

    const baseFailed = `${fullTitle} (failed)`;
    const attempts = ['1'];

    // --- Screenshots: sanitize full filename ---
    attempts.forEach((suffix) => {
        const originalName = `${baseFailed}${suffix}.png`;   // full name, like Cypress
        const safeName = sanitizeFilename(originalName);     // our renamed file

        addContext({ test }, {
            title: 'Screenshot',
            value: `${screenshotsBase}/${safeName}`,
        });
    });

    // --- Video: keep original name, no renaming ---
    const videoName = `${specFileName}.mp4`;

    addContext({ test }, {
        title: 'Video',
        value: `${videosBase}/${videoName}`,
    });
});