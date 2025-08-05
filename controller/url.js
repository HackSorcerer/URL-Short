const shortid = require('shortid');
const URL = require('../models/url');
async function generateURL(req,res){
    const shortID = shortid();
    const body = req.body;
    if(!body.url) return res.status(404).json({ error: 'url is required'})
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory:[],
    });

    return res.json({id:shortID});
}

async function handleanalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    if (!result) {
        return res.status(404).json({ error: "Short URL not found" });
    }
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}
//exporting a function 
module.exports = {
    generateURL,handleanalytics
}