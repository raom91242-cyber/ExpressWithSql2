const express = require('express');
const db = require('./utils/db_connection')
const usersRoutes = require('./routes/userRoutes')
const usersController = require('./controller/userController')
const app = express();


app.use(express.json());

app.use('/users', usersRoutes);



app.listen(3000, () => {
    console.log("Server is running on port 3000");
})