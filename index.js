const express = require('express');
const cors = require('cors');
const {connectToMongoDB} = require('./connect')
const urlRoute = require('./routes/url');
const app = express();
const PORT = 8001;
const URLModel = require('./models/url')

// Middleware
app.use(cors());
app.use(express.json())

connectToMongoDB('mongodb://localhost:27017/short-url')
.then(()=> console.log('Mongodb Connected'));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'URL Shortener API is running' });
});

app.use('/url',urlRoute);

app.get('/:shortId', async (req,res)=>{
    const shortId = req.params.shortId;
    try {
        const entry = await URLModel.findOneAndUpdate({
            shortId,
        },{$push:{
            visitHistory:{
                timeStamp: Date.now(),
            }
        }})
        
        if (!entry) {
            return res.status(404).json({ error: 'Short URL not found' });
        }
        
        res.redirect(entry.redirectURL);
    } catch (error) {
        console.error('Error redirecting:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
})



app.listen(PORT,()=>{console.log(`Server started at PORT ${PORT}`)});
