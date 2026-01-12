require('dotenv').config();
const express = require('express');
const connectToDB = require('./database/db');
const bookRoutes = require('./routes/book-routes')

const PORT = process.env.PORT;

const app = express();

//connect to database
connectToDB()

//middleware -> express.json()
app.use(express.json());

//create routes
app.use('/api/books', bookRoutes)

app.listen(PORT, () => {
    console.log(`Server is now running on port ${PORT}`)

})
