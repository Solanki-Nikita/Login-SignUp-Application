const  express = require('express');
const app = express();
const port = 8000;
const connectDB = require('./db/dbConnection');
const User = require('./db/User');
const cors = require('cors');

//Middleware to parse JSON bodies
app.use(express.json());

//Enable CORS for all routes
app.use(cors());

//Register a new user
app.post('/register', async (req, res) => {
   try{
    const { userName, email, password } = req.body;
    console.log(req.body);
    const newUser = new User({userName, email, password});
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
   }
   catch{
    res.status(500).json({ message: 'Error registering user' });
    }    
});

//Logonin route

app.post('/login', async(req, res) => {
    try{
        const { userName, email, password } = req.body;
        const user = await User.findOne({userName});

        if(!user){
            return res.status(404).json({ message: 'User not found' });
        }
        if(user.password !== password){
            return res.status(401).json({ message: 'Invalid password' });
        }
        res.status(200).json({ message: 'Login successful' });
    }
    catch{
        res.status(500).json({ message: 'Error logging in' });
    }
});

// Connect to MongoDB
connectDB();

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}   );