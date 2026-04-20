const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
    try {
        const browser = await puppeteer.launch({ 
            executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
            headless: 'new' 
        });
        const page = await browser.newPage();
        
        // Increase viewport for high-res diagrams
        await page.setViewport({ width: 1440, height: 2000, deviceScaleFactor: 2 });
        
        const fileUrl = 'file://' + path.resolve(__dirname, 'diagrams.html');
        console.log(`Navigating to ${fileUrl}...`);
        await page.goto(fileUrl, { waitUntil: 'networkidle0' });
        
        // Wait for mermaid to initialize and draw the SVGs
        await new Promise(r => setTimeout(r, 3000));
        
        const diagrams = [
            { id: 'diagram-3.1', name: '3.1_System_Architecture_Overview.png' },
            { id: 'diagram-3.2', name: '3.2_User_Registration_Login_Flow.png' },
            { id: 'diagram-3.3', name: '3.3_Flashcard_Quiz_Session_Flow.png' },
            { id: 'diagram-3.4', name: '3.4_AI_Suggestion_Module_Pipeline.png' },
            { id: 'diagram-3.5', name: '3.5_Entity_Relationship_Diagram.png' }
        ];
        
        for (const diag of diagrams) {
            const element = await page.$(`[id="${diag.id}"]`);
            if (element) {
                const savePath = path.resolve('/Users/aksharadeeps/Downloads/Report_Images', diag.name);
                await element.screenshot({ path: savePath });
                console.log(`Saved diagram ${diag.name}`);
            } else {
                console.log(`Could not find diagram container ${diag.id}`);
            }
        }
        
        await browser.close();
        console.log("All diagram screenshots complete.");
    } catch (e) {
        console.error("Error generating diagrams:", e);
        process.exit(1);
    }
})();
