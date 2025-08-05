const shortid = require('shortid');
const URLModel = require('../models/url');
async function generateURL(req,res){
    try {
        const shortID = shortid();
        const body = req.body;
        if(!body.url) return res.status(400).json({ error: 'url is required'})
        
        // Basic URL validation
        try {
            new URL(body.url);
        } catch (urlError) {
            return res.status(400).json({ error: 'Invalid URL format' });
        }
        
        await URLModel.create({
            shortId: shortID,
            redirectURL: body.url,
            visitHistory:[],
        });

        return res.json({id:shortID});
    } catch (error) {
        console.error('Error generating URL:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

async function handleanalytics(req, res) {
    try {
        const shortId = req.params.shortId;
        const result = await URLModel.findOne({ shortId });
        if (!result) {
            return res.status(404).json({ error: "Short URL not found" });
        }
        return res.json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory,
        });
    } catch (error) {
        console.error('Error fetching analytics:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
//exporting a function 
module.exports = {
    generateURL,handleanalytics
}