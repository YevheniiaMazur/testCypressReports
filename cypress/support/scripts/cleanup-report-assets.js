const fs = require('fs-extra');
const path = require('path');

(async () => {
    const automationRoot = path.join(__dirname, '..', '..');
    const outputRoot = path.join(automationRoot, 'output');

    const splitDir = path.join(outputRoot, 'reports', 'split');
    const screenshotsDir = path.join(outputRoot, 'screenshots');
    const videosDir = path.join(outputRoot, 'videos');

    // Remove split JSON Reports
    await fs.remove(splitDir);
    console.log(`Removed folder with split reports: ${splitDir}`);

    // Remove screenshots (they've been copied into finalreport/resources)
    await fs.remove(screenshotsDir);
    console.log(`Removed folder with screenshots: ${screenshotsDir}`)

    // Remove videos (they've been copied into finalreport/resources)
    await fs.remove(videosDir);
    console.log(`Removed folder with videos: ${videosDir}`);
})