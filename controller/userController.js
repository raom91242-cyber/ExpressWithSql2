const db = require('../utils/db_connection')


const addEntry = (req, res) => {
    const { email, name } = req.body;
    const insertQuery = 'INSERT INTO users (email, name) VALUES (?, ?)';

    db.execute(insertQuery, [email, name], (err) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);

        }

        return res.status(201).send('User added successfully');
    })
}

const updateEntry = (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    const updateQuery = 'UPDATE users SET name = ?, email = ? WHERE id = ?';

    db.execute(updateQuery, [name, email, id], (err, result) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }

        if (result.affectedRows === 0) {
            return res.status(404).send('User not found');
        }

        return res.status(200).send('User updated successfully');

    })
}

const deleteEntry = (req, res) => {
    const { id } = req.params;

    const deleteQuery = `Delete from users where id = ?`;

    db.execute(deleteQuery, [id], (err, result) => {
        if (err) {
            res.status(500).send(err.message);
        }

        if (result.affectedRows === 0) {
            res.status(404).send("User not found");
            return;
        }
        return res.status(200).send("User deleted successfully")
    })
}

module.exports = {
    addEntry,
    updateEntry,
    deleteEntry
}