const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const dataFile = path.join(__dirname, 'data', 'contacts.json');

app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const newContact = {
        id: Date.now(),
        name,
        email,
        message,
        date: new Date().toISOString()
    };

    fs.readFile(dataFile, 'utf8', (err, data) => {
        let contacts = [];
        if (!err && data) {
            try {
                contacts = JSON.parse(data);
            } catch (e) {
                console.error('Error parsing JSON:', e);
            }
        }
        
        contacts.push(newContact);

        fs.writeFile(dataFile, JSON.stringify(contacts, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to save contact.' });
            }
            res.status(201).json({ success: 'Message sent successfully!' });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
