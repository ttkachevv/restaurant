
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());
app.use(express.static(__dirname));

const bookingsFile = path.join(__dirname, 'bookings.json');

app.post('/api/bookings', (req, res) => {
    const { name, phone, date, guests } = req.body;

    if (!name || !phone || !date || !guests) {
        return res.status(400).json({
            message: 'Заполните все поля'
        });
    }

    let bookings = [];

    if (fs.existsSync(bookingsFile)) {
        bookings = JSON.parse(fs.readFileSync(bookingsFile, 'utf8'));
    }

    const booking = {
        id: Date.now(),
        name,
        phone,
        date,
        guests,
        createdAt: new Date().toISOString()
    };

    bookings.push(booking);

    fs.writeFileSync(
        bookingsFile,
        JSON.stringify(bookings, null, 2)
    );

    res.status(201).json({
        message: 'Бронирование успешно отправлено!'
    });
});

app.listen(PORT, () => {
    console.log(`LA VITA server запущен: http://localhost:${PORT}`);
});
