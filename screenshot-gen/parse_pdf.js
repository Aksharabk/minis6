const fs = require('fs');
const pdf = require('pdf-parse');

async function run() {
  try {
    const parse = typeof pdf === 'function' ? pdf : pdf.default;
    const data1 = await parse(fs.readFileSync('/Users/aksharadeeps/Downloads/Untitled document (2).pdf'));
    console.log('--- TARGET DOC ---\n', data1.text);
    const data2 = await parse(fs.readFileSync('/Users/aksharadeeps/Downloads/mini sample .pdf'));
    console.log('\n--- SAMPLE DOC ---\n', data2.text);
  } catch (e) {
    console.error('Error:', e, '\nmodule:', pdf);
  }
}
run();
