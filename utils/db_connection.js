const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'mohit',
    database: 'sharpner',
    port: 3307
});

connection.connect((err) => {
    if (err) {
        console.log(err);
        return
    }
    console.log('Connection has been created');
})

const createUsers = `Create TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
   NAME VARCHAR(100),
    Email VARCHAR(100)
)`;



connection.query(createUsers);


console.log("TABLE created successfully");

module.exports = connection;


