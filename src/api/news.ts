import express from 'express';
import dotenv from 'dotenv';
var newsRouter = express.Router();
dotenv.config();
var newsApiKey = process.env.NEWS_API_KEY;

/* Get the company news data  */
newsRouter.get('/:ticker', function (req, res, next) {

    const news: any = {};
    const ticker = req.params.ticker;

    fetch(`https://newsapi.org/v2/everything?apiKey=${newsApiKey}&q=${ticker}`, {
      signal: AbortSignal.timeout(5000)
    })
        .then(res => res.json())
        .then(function (data) {
     
            if (!data) {
                news.results = [];
                news.success = false;
            } else {
                news.results = processNews(data.articles);
                news.success = true;
            }
            res.send(news)
        });
});


function processNews(data: any) {

    const results = [];

    for (var i = 0; i < data.length; i++) {
        if (data[i].url && data[i].title && data[i].description && data[i].source.name
            && data[i].urlToImage && data[i].publishedAt) {
            results.push({
                url: data[i].url,
                title: data[i].title,
                description: data[i].description,
                source: data[i].source.name,
                urlToImage: data[i].urlToImage,
                publishedAt: data[i].publishedAt
            });

        }
    }

    return results;

}

export default newsRouter;
//module.exports = router;
