const https = require('https');
const fs = require('fs');

const data = fs.readFileSync('lib/data.ts', 'utf8');
const regex = /https:\/\/images\.unsplash\.com\/[^"\s]+/g;
const urls = [...data.matchAll(regex)].map(m => m[0]);

function check(url) {
  return new Promise((resolve) => {
    const req = https.request(url, { method: 'HEAD', timeout: 10000 }, (res) => {
      resolve({ url, status: res.statusCode });
    });
    req.on('error', (err) => resolve({ url, status: 'ERROR: ' + err.message }));
    req.on('timeout', () => { req.destroy(); resolve({ url, status: 'TIMEOUT' }); });
    req.end();
  });
}

(async () => {
  let broken = 0;
  for (const url of urls) {
    const result = await check(url);
    if (result.status !== 200) {
      broken++;
      console.log(`${result.status}  ${url}`);
    }
  }
  if (broken === 0) {
    console.log(`All ${urls.length} images are OK (200)`);
  } else {
    console.log(`\n${broken} broken images found out of ${urls.length}`);
  }
})();

