const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const PORT = 3000;
// 외부 접속을 위해 0.0.0.0으로 바인딩합니다.
const HOST = '0.0.0.0'; 

const server = http.createServer((req, res) => {
  // GET 메서드만 허용
  if (req.method === 'GET') {
    
    // 1. GET / : 정적 HTML 페이지 서빙
    if (req.url === '/') {
      const filePath = path.join(__dirname, 'assets', 'week1.html');
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('500 Internal Server Error');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
      });
    } 
    // 2. GET /api/info : OS 정보 반환
    else if (req.url === '/api/info') {
      const osInfo = {
        type: os.type(),
        hostname: os.hostname(),
        cpu_count: os.cpus().length,
        total_memory_mb: Math.floor(os.totalmem() / (1024 * 1024)),
        uptime_hours: Number((os.uptime() / 3600).toFixed(2))
      };
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(osInfo));
    } 
    // 3. GET /health : 헬스체크 API
    else if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ status: 'ok' }));
    } 
    // 4. 존재하지 않는 경로 : 404 에러 처리
    else {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Not Found' }));
    }
    
  } else {
    // GET 요청이 아닌 경우 405 처리
    res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
