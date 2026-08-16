const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB using the environment variable
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB!'))
  .catch(err => console.error('MongoDB connection error:', err));

const questionSchema = new mongoose.Schema({
    q: String, options: [String], a: String, sol: String
});
const Question = mongoose.model('Question', questionSchema);

// Auto-add questions if the database is empty
const seedDB = async () => {
    const count = await Question.countDocuments();
    if(count === 0) {
        await Question.insertMany([
            { q: "A sunflower features spirals extending outward... how many arms are in the next set?", options: ["A) 48", "B) 55", "C) 68", "D) 89"], a: "B) 55", sol: "Fibonacci sequence: 21 + 34 = 55." },
            { q: "Identify the next number in the sequence: 2, 3, 5, 8, 13, X.", options: ["A) 18", "B) 21", "C) 24", "D) 34"], a: "B) 21", sol: "8 + 13 = 21." }
            // You can paste the rest of your 98 questions here later!
        ]);
        console.log("Database Seeded!");
    }
};
seedDB();

// API Route to get questions
app.get('/api/questions', async (req, res) => {
    const questions = await Question.find();
    res.json(questions);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));