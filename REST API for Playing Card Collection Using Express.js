const express = require('express');
const app = express();
app.use(express.json());

let cards = [
  { id: 1, suit: 'spades', value: 'A' },
  { id: 2, suit: 'hearts', value: 'K' },
  { id: 3, suit: 'diamonds', value: 'Q' }
];

// Get all cards
app.get('/cards', (req, res) => {
  res.json(cards);
});

// Get a card by id
app.get('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const card = cards.find(c => c.id === id);
  if (!card) return res.status(404).json({ error: 'Card not found' });
  res.json(card);
});

// Add a new card
app.post('/cards', (req, res) => {
  const { value, suit } = req.body;
  const id = cards.length ? cards[cards.length - 1].id + 1 : 1;
  const newCard = { id, value, suit };
  cards.push(newCard);
  res.json(newCard);
});

// Delete a card by id
app.delete('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = cards.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ error: 'Card not found' });
  const removed = cards.splice(index, 1)[0];
  res.json({ message: `Removed card with ID ${id}`, card: removed });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
