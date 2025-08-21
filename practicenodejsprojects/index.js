const express = require("express");
const jwt = require("jsonwebtoken");
const jwtPassword = "123456";

const app = express();

app.use(express.json());

const ALL_USERS = [
  {
    username: "harkirat@gmail.com",
    password: "123",
    name: "harkirat singh",
  },
  {
    username: "raman@gmail.com",
    password: "123321",
    name: "Raman singh",
  },
  {
    username: "priya@gmail.com",
    password: "123321",
    name: "Priya kumari",
  },
];

function userExists(username, password) {
  for (let i = 0; i < ALL_USERS.length; i++) {
    if (
      ALL_USERS[i].username === username &&
      ALL_USERS[i].password === password
    ) {
      return true;
    }
  }
  return false;
}

app.post("/signin", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;

  if (!userExists(username, password)) {
    return res.status(403).json({
      msg: "User doesn't exist in our in-memory db",
    });
  }

  var token = jwt.sign({ username: username }, jwtPassword);
  return res.json({
    token,
  });
});

app.get("/users", function (req, res) {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(400).json({
      msg: "Authorization token is required",
    });
  }

  try {
    const decoded = jwt.verify(token, jwtPassword);
    const username = decoded.username;

    // Filter out the user from the list based on the decoded username
    const filteredUsers = ALL_USERS.filter(user => user.username !== username);

    return res.json(filteredUsers); // Return the filtered list
  } catch (err) {
    return res.status(403).json({
      msg: "Invalid or expired token",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
