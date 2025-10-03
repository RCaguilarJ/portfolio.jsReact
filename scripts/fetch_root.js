const http = require('http');
http.get('http://localhost:3000/', (res) => {
  console.log('STATUS', res.statusCode);
  let d = '';
  res.on('data', (c) => d += c);
  res.on('end', () => {
    console.log('LENGTH', d.length);
    console.log('BODY_PREVIEW:\n', d.slice(0, 3000));
  });
}).on('error', (e) => {
  console.error('ERR', e);
  process.exit(1);
});
