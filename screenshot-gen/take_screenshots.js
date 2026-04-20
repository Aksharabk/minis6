const puppeteer = require('puppeteer');
const fs = require('fs');
const { Document, Packer, Paragraph, ImageRun } = require('docx');

async function run() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 412, height: 915 }); // Pixel Pro size
  
  const screenshots = [];

  const takeScreenshot = async (name) => {
    await new Promise(r => setTimeout(r, 1000));
    const path = `${name}.png`;
    await page.screenshot({ path });
    screenshots.push(path);
    console.log(`Saved ${path}`);
  };

  try {
    console.log('Navigating to app...');
    await page.goto('http://localhost:5174/', { waitUntil: 'networkidle0' });
    await takeScreenshot('1_Login_Screen');

    console.log('Signing up...');
    let buttons = await page.$$('button');
    for (let btn of buttons) {
      let text = await page.evaluate(el => el.textContent, btn);
      if (text.includes('Sign up here')) { await btn.click(); break; }
    }
    
    await takeScreenshot('2_Signup_Screen');

    const inputs = await page.$$('input.input-premium');
    if (inputs.length >= 2) {
      const username = `testuser${Date.now()}`;
      await inputs[0].type(username);
      await inputs[1].type('password123');
      
      buttons = await page.$$('button');
      for (let btn of buttons) {
        let text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('Sign Up')) { await btn.click(); break; }
      }
      
      console.log(`Waiting for Dashboard for ${username}...`);
      await page.waitForFunction(() => document.body.innerText.includes('Welcome back'), { timeout: 10000 });
      await takeScreenshot('3_Dashboard');

      console.log('Starting new quiz...');
      buttons = await page.$$('button');
      for (let btn of buttons) {
        let text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('Start New Quiz')) { await btn.click(); break; }
      }

      await page.waitForFunction(() => document.body.innerText.includes('Master Any Subject'), { timeout: 5000 });
      await takeScreenshot('4_Subject_Input');

      console.log('Generating flashcards...');
      const subjInput = await page.$('input.input-premium');
      if (subjInput) {
          await subjInput.type('Computer Science fundamentals');
      }
      
      buttons = await page.$$('button');
      for (let btn of buttons) {
        let text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('Generate Flashcards')) { await btn.click(); break; }
      }

      await new Promise(r => setTimeout(r, 500));
      await takeScreenshot('5_Loading_Screen');

      console.log('Waiting for questions to load (could take a few seconds)...');
      await page.waitForFunction(() => document.querySelector('.flashcard-scene'), { timeout: 60000 });
      await takeScreenshot('6_Quiz_Question');

      let firstAnswerScreenshot = false;
      console.log('Answering questions...');
      while (true) {
        const isComplete = await page.evaluate(() => document.body.innerText.includes('Complete') || document.body.innerText.includes('Victory'));
        if (isComplete) break;

        const hasScene = await page.$('.flashcard-scene');
        if (hasScene) {
          await page.click('.flashcard-scene');
          if (!firstAnswerScreenshot) {
             await takeScreenshot('7_Quiz_Answer');
             firstAnswerScreenshot = true;
          } else {
             await new Promise(r => setTimeout(r, 500));
          }

          buttons = await page.$$('button');
          let clicked = false;
          for (let btn of buttons) {
            let text = await page.evaluate(el => el.textContent, btn);
            if (text.includes('I Knew It') || text.includes('I Missed It')) {
              await btn.click();
              clicked = true;
              break;
            }
          }
          if (!clicked) break; 
        } else {
          break;
        }
      }
      
      await page.waitForFunction(() => document.body.innerText.includes('Complete') || document.body.innerText.includes('Victory'), { timeout: 10000 });
      await takeScreenshot('8_Results_Screen');

      console.log('Going to Leaderboard...');
      buttons = await page.$$('button');
      for (let btn of buttons) {
        let text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('View Leaderboard') || text.includes('Full Leaderboard')) { await btn.click(); break; }
      }
      
      await page.waitForFunction(() => document.body.innerText.includes('Leaderboard'), { timeout: 10000 });
      await takeScreenshot('9_Leaderboard');
    }

  } catch (err) {
    console.error('Error in script run: ', err);
    await page.screenshot({ path: 'Error_Screenshot.png' });
    screenshots.push('Error_Screenshot.png');
  } finally {
    await browser.close();
  }

  console.log('Building Word document...');
  const children = [];
  
  for (const file of screenshots) {
    const title = file.replace('.png', '').replace(/^\d+_/, '').replace(/_/g, ' ');
    children.push(
      new Paragraph({ text: title, heading: 'Heading2' })
    );
    children.push(
      new Paragraph({
        children: [
          new ImageRun({
            data: fs.readFileSync(file),
            transformation: { width: 300, height: 600 },
          }),
        ],
      })
    );
  }

  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync('/Users/aksharadeeps/myapp/App_Screenshots.docx', buffer);
  console.log('Screenshots generated and packaged into /Users/aksharadeeps/myapp/App_Screenshots.docx');
}

run();
