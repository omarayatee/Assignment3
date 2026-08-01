// Assignment3
// Part 2
const express = require("express");
const { resolve } = require("node:path");
const fs = require("fs");
const app = express();
const port = 3000;

// Q1
app.use(express.json());



app.post("/user", (req, res) => {
  const { name, age, email } = req.body;

  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file." });
    }

    let users = JSON.parse(data);

    const userExists = users.find((user) => user.email === email);

    if (userExists) {
      return res.json({ message: "Email Already exists." });
    }

    users.push({ name, age, email });

    fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "Error writing file." });
      }

      res.json({ message: "User added Successfully." });
    });
  });
});



app.listen(port, "127.0.0.1", 511, () => {
  console.log(`Server is runing on port ::: ${port}`);
});




// Q2
app.patch("/user/:id", (req, res) => {
  const id = Number(req.params.id);

  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file." });
    }

    let users = JSON.parse(data);

    const user = users.find((user) => user.id === id);

    if (!user) {
      return res.json({ message: "User Id Not Found." });
    }

    if (req.body.name) {
      user.name = req.body.name;
    }

    if (req.body.age) {
      user.age = req.body.age;
    }

    if (req.body.email) {
      const emailExists = users.find(
        (u) => u.email === req.body.email && u.id !== id
      );

      if (emailExists) {
        return res.json({ message: "Email Already exists." });
      }

      user.email = req.body.email;
    }

    fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "Error writing file." });
      }

      const field = Object.keys(req.body)[0];

      res.json({
        message: `User ${field} updated successfully.`,
      });
    });
  });
});




// Q3
app.delete("/user/:id", (req, res) => {
  
  const id = Number(req.params.id || req.body.id);

  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file." });
    }

    let users = JSON.parse(data);

    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      return res.json({ message: "user id not found" });
    }

    users.splice(userIndex, 1);

    fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "Error writing file." });
      }

      res.json({ message: "user deleted successfully" });
    });
  });
});



// Q4
app.get("/user/getByName", (req, res) => {
  const { name } = req.query;

  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file." });
    }

    const users = JSON.parse(data);

    const user = users.find(
      (user) => user.name.toLowerCase() === name.toLowerCase()
    );

    if (!user) {
      return res.json({ message: "user name not found" });
    }

    res.json(user);
  });
});


// Q5
app.get("/user", (req, res) => {
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Error reading file.",
      });
    }

    const users = JSON.parse(data);

    res.json(users);
  });
});



// Q6
app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.minAge);

  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file." });
    }

    const users = JSON.parse(data);

    const filteredUsers = users.filter((user) => user.age >= minAge);

    if (filteredUsers.length === 0) {
      return res.json({ message: "no user found" });
    }

    res.json(filteredUsers);
  });
});




// Q7
app.get("/user/:id", (req, res) => {
  const id = Number(req.params.id);

  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Error reading file.",
      });
    }

    const users = JSON.parse(data);

    const user = users.find((user) => user.id === id);

    if (!user) {
      return res.json({
        message: "User not found.",
      });
    }

    res.json(user);
  });
});