const fs = require('fs-extra');
const path = require('path');

function sanitizeFilename(name) {
    return name
        .replace(/[<>:"/\\|?*]/g, '')
        .replace(/\s+/g, '_')
        .replace(/,+/g, '_')
        .replace(/_{2,}/g, '_');
}

(async () => {
    const automationRoot = path.join(__dirname, '..', '..');

    const srcScreenshots = path.join(automationRoot, 'output', 'screenshots');
    const srcVideos = path.join(automationRoot, 'output', 'videos');

    const finalReportDir = path.join(automationRoot, 'output', 'reports', 'finalreport');
    const dstResources = path.join(finalReportDir, 'resources');
    const dstVideos = path.join(dstResources, 'videos');

    await fs.remove(dstResources);
    await fs.ensureDir(dstResources);
    await fs.ensureDir(dstVideos);

    // Screenshots: copy + rename using full original filename
    if (await fs.pathExists(srcScreenshots)) {
        const specDirs = await fs.readdir(srcScreenshots);

        for (const specDir of specDirs) {
            const srcSpecDir = path.join(srcScreenshots, specDir);
            if (!(await fs.stat(srcSpecDir)).isDirectory()) continue;

            const dstSpecDir = path.join(dstResources, specDir);
            await fs.ensureDir(dstSpecDir);

            const files = await fs.readdir(srcSpecDir);
            for (const file of files) {
                if (!file.toLowerCase().endsWith('.png')) continue;

                const safeName = sanitizeFilename(file);

                await fs.copy(
                    path.join(srcSpecDir, file),
                    path.join(dstSpecDir, safeName)
                );
            }
        }

        console.log(`Copied & renamed screenshots ${dstResources}`);
    } else {
        console.log('No screenshots folder found, skipping screenshot copy');
    }

    // Videos: copy non-compressed only (keep original filenames)
    if (await fs.pathExists(srcVideos)) {
        const videos = await fs.readdir(srcVideos);

        for (const file of videos) {
            const lower = file.toLowerCase();
            if (!lower.endsWith('.mp4')) continue;

            // Skip compressed variants, e.g. "*compressed*.mp4"
            if (lower.includes('compressed')) {
                console.log(`Skipping compressed video: ${file}`);
                continue;
            }

            await fs.copy(
                path.join(srcVideos, file),
                path.join(dstVideos, file)
            );
            console.log(`Copied video ${file} -> ${path.join('videos', file)}`);
        }

        console.log(`Copied videos -> ${dstVideos}`);
    } else {
        console.log('No videos folder found, skipping video copy');
    }
})();