const fs = require("fs");

function handleRoutes(req, res) {
  const { method, url } = req;
  res.setHeader("Content-Type", "text/html");

  if (url === "/" && method === "GET") {
    res.write("<html>");
    res.write("<head><title>Welcome to the page</title></head>");
    res.write(
      '<body><h1>Welcome to the page</h1><form action="/create-user" method="POST"><input type="text" name="username"/><button>Send username</button></form></body>',
    );
    res.write("</html>");
    return res.end();
  }
  if (url === "/users" && method === "GET") {
    res.write("<html>");
    res.write("<head><title>My users</title></head>");
    res.write(
      "<body><h1>Users list</h1><ul><li>User 1</li><li>User 2</li></ul></body>",
    );
    res.write("</html>");
  }

  const body = [];

  if (url === "/create-user" && method === "POST") {
    req.on("data", (chunk) => {
      body.push(chunk);
    });

    return req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      const username = parsedBody.split("=")[1];
      fs.writeFile("users.txt", username, (err) => {
        if (err) {
          console.error("Error writing to file:", err);
          res.statusCode = 500;
          res.end("Internal Server Error");
          return;
        }
        res.statusCode = 302;
        res.setHeader("Location", "/users");
        return res.end();
      });
    });
  }

  res.end();
}

module.exports = handleRoutes;
