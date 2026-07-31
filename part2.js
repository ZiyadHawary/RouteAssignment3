const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

const usersFilePath = path.join(__dirname, 'users.json');

// Helpers
function readUsers() {
  const data = fs.readFileSync(usersFilePath, 'utf8');
  return JSON.parse(data);
}

function writeUsers(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

// 1. POST /user - add new user
app.post('/user', (req, res) => {
  const users = readUsers();
  const { name, age, email } = req.body;

  const emailExists = users.some(u => u.email === email);
  if (emailExists) {
    return res.json({ message: 'Email already exists.' });
  }

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    age,
    email
  };

  users.push(newUser);
  writeUsers(users);
  res.json({ message: 'User added successfully.' });
});

// 2. PATCH /user/:id - update user
app.patch('/user/:id', (req, res) => {
  const users = readUsers();
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.json({ message: 'User ID not found.' });
  }

  const { name, age, email } = req.body;
  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;
  if (email !== undefined) user.email = email;

  writeUsers(users);
  res.json({ message: 'User age updated successfully.' });
});
// 3. DELETE a user by ID
app.delete(['/user/:id', '/user'], (req, res) => {
    const users = readUsers();
    
    const id = parseInt(req.params.id || req.body.id);

    if (isNaN(id)) {
        return res.json({ message: "Please provide a valid User ID." });
    }

    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
        return res.json({ message: "User ID not found." });
    }


    users.splice(userIndex, 1);
    
    writeUsers(users);
    res.json({ message: "User deleted successfully." });
});

// 4. GET /user/getByName - get by name (query param)
app.get('/user/getByName', (req, res) => {
  const users = readUsers();
  const { name } = req.query;
  const user = users.find(u => u.name === name);

  if (!user) {
    return res.json({ message: 'User name not found.' });
  }

  res.json(user);
});

// 5. GET /user - get all users
app.get('/user', (req, res) => {
  const users = readUsers();
  res.json(users);
});

// 6. GET /user/filter - filter by min age
app.get('/user/filter', (req, res) => {
  const users = readUsers();
  const minAge = Number(req.query.minAge);
  const filtered = users.filter(u => u.age >= minAge);

  if (filtered.length === 0) {
    return res.json({ message: 'no user found' });
  }

  res.json(filtered);
});

// 7. GET /user/:id - get by id
app.get('/user/:id', (req, res) => {
  const users = readUsers();
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.json({ message: 'User not found.' });
  }

  res.json(user);
});

app.listen(3000, () => console.log('Server running on port 3000'));
