const express = require('express');

const {generateURL,handleanalytics} = require('../controller/url');

const router  = express.Router();

router.post('/',generateURL);

router.get('/analytics/:shortId',handleanalytics);

module.exports = router;