import http from 'node:http';

const paths = ['/health','/api/user/me','/api/clients','/api/integrations','/api/vendors','/api/alerts','/api/scans','/api/passports'];

for (const path of paths) {
  const res = await new Promise((resolve, reject) => {
    const req = http.get({ host: '127.0.0.1', port: 4173, path }, (r) => {
      let data = '';
      r.setEncoding('utf8');
      r.on('data', chunk => data += chunk);
      r.on('end', () => resolve({ status: r.statusCode, headers: r.headers, body: data }));
    });
    req.on('error', reject);
  });
  console.log(`PATH ${path}`);
  console.log(`STATUS ${res.status}`);
  console.log(`CT ${res.headers['content-type']}`);
  console.log(res.body.slice(0, 240));
  console.log('---');
}
