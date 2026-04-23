/*Server should respond to GET (browser url) requests to http://localhost:8080/ with the text "Hello World"
Server should respond with a status code of 200
Server should log each request path (e.g. / or /test) at the standard out (console)
Server should indicate when it is listening and on which port
All tests should pass*/
 const express = require('express');
 const app = express();
 const port = 8080;

// Middleware to log each request path
app.use((req, res, next) => {
  console.log(req.path);
  next();
});

app.get('/', (req, res) => {
  res.send('Hello World');
});

 app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
 });

/* app.get('/', (req, res) => {
  res.send('GET request to the homepage');
});*/