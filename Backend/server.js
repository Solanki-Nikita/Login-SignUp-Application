const  express = require('express');
const app = express();
const port = 8000;
const connectDB = require('./db/dbConnection');
const User = require('./db/User');

//Middleware to parse JSON bodies
app.use(express.json());

//Register a new user
app.post('/register', async (req, res) => {
    try{
        const { userName, email } = req.body;           
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Error registering user' });
    }
});

// Connect to MongoDB
connectDB();

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}   );