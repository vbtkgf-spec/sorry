/**
 * Heartfelt Apology Card - Express Backend Server
 * Handles static hosting, card JSON persistence, and shareable short-link routes.
 */

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const CARDS_FILE = path.join(__dirname, 'cards_db.json');

app.use(express.json({ limit: '50mb' }));
app.use(express.static(__dirname));

// Helper: Read Cards Database
function readCards() {
    try {
        if (!fs.existsSync(CARDS_FILE)) return {};
        const data = fs.readFileSync(CARDS_FILE, 'utf8');
        return JSON.parse(data || '{}');
    } catch (e) {
        return {};
    }
}

// Helper: Save Cards Database
function writeCards(cards) {
    try {
        fs.writeFileSync(CARDS_FILE, JSON.stringify(cards, null, 2), 'utf8');
    } catch (e) {
        console.error("Database write error:", e);
    }
}

// API: Save Custom Card Data & Return Short ID
app.post('/api/cards', (req, res) => {
    try {
        const cardData = req.body;
        const cardId = Math.random().toString(36).substring(2, 9);
        const cards = readCards();
        cards[cardId] = cardData;
        writeCards(cards);
        res.json({ success: true, cardId, url: `${req.protocol}://${req.get('host')}/c/${cardId}` });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// API: Get Card Data by ID
app.get('/api/cards/:cardId', (req, res) => {
    const cards = readCards();
    const card = cards[req.params.cardId];
    if (card) {
        res.json({ success: true, card });
    } else {
        res.status(404).json({ success: false, error: 'Card not found' });
    }
});

// Route: Receiver View by Card ID
app.get('/c/:cardId', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`💖 Heartfelt Apology Card Server Running!`);
    console.log(`👉 Local Server: http://localhost:${PORT}`);
    console.log(`==================================================\n`);
});
