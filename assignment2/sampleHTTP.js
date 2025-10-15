const http = require('http');

const htmlString = `
<!DOCTYPE html>
<html>
<body>
<h1>Clock</h1>
<button id="getTimeBtn">Get the Time</button>
<p id="time"></p>
<script>
document.getElementById('getTimeBtn').addEventListener('click', async () => {
    const res = await fetch('/time');
    const timeObj = await res.json();
    console.log(timeObj);
    const timeP = document.getElementById('time');
    timeP.textContent = timeObj.time;
});
</script>
</body>
</html>
`;

const server = http.createServer({
  keepAliveTimeout: 60000
}, (req, res) => {
  console.log(req.url);
  if (req.url === "/") {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(htmlString);
  } else if (req.url === "/time") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      time: new Date().toISOString()
    }));
  }
});

server.listen(8000);