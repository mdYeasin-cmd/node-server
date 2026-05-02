const express = require('express');

function setRoutes(app) {
    app.get('/', (req, res) => {
        res.send('Welcome to the Express App!');
    });

    // Additional routes can be added here
    app.get('/about', (req, res) => {
        res.status(200).json({
            message: 'This is the about page of the Express App.',
            data: {
                name: 'Express App',
                version: '1.0.0',
                app: "Express"
            },

        });
    });

    // add a post route to add user details by user name, email, address, and phone number and it will save in the file system file name will userData.json
    // previous data will stay and add new data
    app.post("/add-user", (req, res) => {
        const fs = require('fs');
        const path = require('path');
        const userFile = path.join(__dirname, '../../userData.json');
        const { name, email, address, phone } = req.body;

        if (!name || !email || !address || !phone) {
            return res.status(400).json({ error: 'All fields are required: name, email, address, phone' });
        }

        // Read existing data
        let users = [];
        if (fs.existsSync(userFile)) {
            try {
                const data = fs.readFileSync(userFile, 'utf8');
                users = JSON.parse(data);
            } catch (err) {
                return res.status(500).json({ error: 'Failed to read user data.' });
            }
        }

        // Add new user
        users.push({ name, email, address, phone });

        // Save updated data
        try {
            fs.writeFileSync(userFile, JSON.stringify(users, null, 2));
            res.status(201).json({ message: 'User added successfully.' });
        } catch (err) {
            res.status(500).json({ error: 'Failed to save user data.' });
        }
    });
}

module.exports = setRoutes;