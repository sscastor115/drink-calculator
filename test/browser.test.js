const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync} = require('node:child_process');


test('browser selections, quote clearing, reset and card duration parity', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'drink-ui-'));
  try {
    for(const file of ['pricing.js','data.js','app.js','styles.css'])
      fs.copyFileSync(path.join(__dirname,'..',file),path.join(tmp,file));
    const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').replace(/<img[^>]+>/g,'');
    const script = function () {
      const el = id => document.getElementById(id);
      const check = (ok,reason) => { if(!ok) throw Error(reason); };
      function input(id,value) {
        el(id).value = value;
        el(id).dispatchEvent(new Event('input',{bubbles:true}));
      }
      const card = () => document.querySelector('.cruise-card');
      check(el('packageTotal').textContent==='—','initial quote');
      input('packagePrice','80'); input('cruiseDays','4');
      check(el('packageTotal').textContent==='$377.60','actual quote and days');
      check(card().textContent.includes('$377.60') && card().textContent.includes('4 days'),'card');
      input('packagePrice','');check(el('packageTotal').textContent==='—','cleared quote');
      input('cruiseLine','carnival');input('packageOption','wine5');
      check(el('currentPackageValue').textContent==='$151.20','wine SKU');
      input('quantity','2');check(el('currentPackageValue').textContent==='$302.40','quantity');
      el('resetPricingButton').click();check(el('quantity').value==='1','pricing reset');
      el('resetAllButton').click();
      check(el('cruiseDays').value==='7' && el('packageTotal').textContent==='—' && card().textContent.includes('7 days'),'full reset');
      document.body.textContent='BROWSER_ASSERTIONS_PASSED';
    };
    const page=path.join(tmp,'index.html');
    fs.writeFileSync(page,html.replace('</body>','<script>('+script.toString()+')()</script></body>'));
    const runner = `
import os, sys, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
os.chdir(sys.argv[1])
server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever, daemon=True).start()
from playwright.sync_api import sync_playwright
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"), args=["--no-sandbox"])
    page = browser.new_page()
    page.on("pageerror", lambda err: print(err, file=sys.stderr))
    page.goto(f"http://127.0.0.1:{server.server_port}/index.html", wait_until="domcontentloaded")
    print(page.locator("body").inner_text())
    browser.close()
`;
    const output=execFileSync('python',['-c',runner,tmp],{encoding:'utf8',timeout:30000});
    assert.equal(output.trim(),'BROWSER_ASSERTIONS_PASSED');
  } finally {fs.rmSync(tmp,{recursive:true,force:true});}
});
