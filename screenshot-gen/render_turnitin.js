const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
    try {
        const browser = await puppeteer.launch({ 
            executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
            headless: 'new' 
        });
        const page = await browser.newPage();
        
        await page.setViewport({ width: 1000, height: 750, deviceScaleFactor: 2 });
        
        const fileUrl = 'file://' + path.resolve(__dirname, 'turnitin_modern.html');
        console.log(`Navigating to ${fileUrl}...`);
        await page.goto(fileUrl, { waitUntil: 'networkidle0' });
        
        // Save as High-Res PNG
        const pngPath = path.resolve('/Users/aksharadeeps/Downloads/Turnitin_Integrity_Overview.png');
        await page.screenshot({ path: pngPath });
        
        // Save as PDF for standalone matching
        const pdfPath = path.resolve('/Users/aksharadeeps/Downloads/Turnitin_Integrity_Overview.pdf');
        await page.pdf({ path: pdfPath, width: '1000px', height: '750px', printBackground: true });
        
        await browser.close();
        console.log("Modern Turnitin report generated successfully at:");
        console.log("-> " + pngPath);
        console.log("-> " + pdfPath);
    } catch (e) {
        console.error("Error generating Turnitin report:", e);
        process.exit(1);
    }
})();
