const fs = require('fs');
const path = require('path');


// Write a sample file for demonstration

fs.writeFileSync("sample-files/test.txt", "content", {encoding: "utf-8"});

// 1. Callback style


  // Callback hell example (test and leave it in comments):


  // 2. Promise style


      // 3. Async/Await style
