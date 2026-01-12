import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
var stocksRouter = express.Router();
var tingoApiKey = process.env.TINGO_API_KEY;


stocksRouter.get('/search', function (req, res, next) {
    var result = {
        results: [],
        total: 0
    };
    res.send(result);
});

/* Search for company names api for autocomplete */
stocksRouter.get('/search/:ticker', function (req, res, next) {
    const companies = [];
    const ticker = req.params.ticker;
    fetch(`https://api.tiingo.com/tiingo/utilities/search?query=${ticker}&token=${tingoApiKey}`, {
        signal: AbortSignal.timeout(5000)
    })
        .then(res => res.json())
        .then(data => processData(data))
        .then(data => res.send(data));
});

/* Get the details for the company */
stocksRouter.get('/detail/:ticker', function (req, res, next) {
    const details: any = {};
    const ticker = req.params.ticker;
    fetch(`https://api.tiingo.com/tiingo/daily/${ticker}?token=${tingoApiKey}`, {
        signal: AbortSignal.timeout(5000)
    })
        .then(res => res.json())
        .then(function (data) {
            if (!data || data.detail) {
                details.results = {};
                details.success = false;
            } else {
                details.results = data;
                details.success = true;
            }
            res.send(details)
        });
});


/* Get the company price data  */
stocksRouter.get('/price/:ticker', function (req, res, next) {
    const price: any = {};
    const ticker = req.params.ticker;
    // console.log("\nrequesting company price\n");
    fetch(`https://api.tiingo.com/iex/?tickers=${ticker}&token=${tingoApiKey}`, {
        signal: AbortSignal.timeout(5000)
    })
        .then(res => res.json())
        .then(function (data) {
            if (!data) {
                price.results = {};
                price.success = false;
            } else {
                price.results = data[0];
                price.success = true;
            }
            res.send(price)
        });
});

/* Get the  price data for more than one ticker */
stocksRouter.get('/price/multi/:tickers', function (req, res, next) {
    const price: any = {};
    const tickers = req.params.tickers;
    // console.log("\nrequesting company price\n");
    fetch(`https://api.tiingo.com/iex/?tickers=${tickers}&token=${tingoApiKey}`, {
        signal: AbortSignal.timeout(5000)
    })
        .then(res => res.json())
        .then(function (data) {
            if (!data) {
                price.results = []
                price.success = false;
            } else {
                price.results = data;
                price.success = true;
            }
            res.send(price)
        });
});


/* Get the daily chart data */
stocksRouter.get('/chart/daily/:ticker/:startDate', function (req, res, next) {

    const dailyChart: any = {};
    const ticker = req.params.ticker;
    const startDate = req.params.startDate;

    fetch(`https://api.tiingo.com/iex/${ticker}/prices?startDate=${startDate}&resampleFreq=4min&token=${tingoApiKey}`, {
        signal: AbortSignal.timeout(5000)
    })
        .then(res => res.json())
        .then(function (data) {
            if (data.details) {
                dailyChart.results = [];
                dailyChart.success = false;
            } else {
                dailyChart.results = data;
                dailyChart.success = true;
            }
            res.send(dailyChart)
        });
});

/* Get the daily chart data */
stocksRouter.get('/chart/historical/:ticker', function (req, res, next) {
    const dateTwoYears = new Date();
    dateTwoYears.setFullYear(dateTwoYears.getFullYear() - 2);
    const startDate = getDateStr(dateTwoYears);
    console.log(startDate);
    const histChart: any = {};
    const ticker = req.params.ticker;
    console.log(`\nrequesting company historical chart for ${ticker} from ${startDate}\n`);

    fetch(`https://api.tiingo.com/tiingo/daily/${ticker}/prices?startDate=${startDate}&resampleFreq=daily&token=${tingoApiKey}`, {
        signal: AbortSignal.timeout(5000)
    })
        .then(res => res.json())
        .then(function (data) {
            if (!data || data.detail) {
                histChart.results = [];
                histChart.success = false;
            } else {
                histChart.results = data;
                histChart.success = true;
            }
            res.send(histChart)
        });
});


function processHistChart(data: any) {
    const results: { volume: any[], ohlc: any[] } = {
        volume: [],
        ohlc: []
    };

    for (var i = 0; i < data.length; i++) {
        results.volume.push([
            new Date(data[i].date).getTime(),
            data[i].volume
        ]);
        results.ohlc.push([
            new Date(data[i].date).getTime(),
            data[i].open,
            data[i].high,
            data[i].low,
            data[i].close
        ])
    }
    return results;
}

function processData(data: any) {
    var result: { results: any[], total: number } = {
        results: [],
        total: 0
    };
    for (var i = 0; i < data.length; i++) {
        // console.log()
        if (data[i].name) {
            result.results.push({
                name: data[i].name,
                ticker: data[i].ticker
            })
        }
    }
    result.total = result.results.length;
    return result;
}

function getDateStr(date: any) {
    let month = '' + (date.getMonth() + 1);
    let day = '' + date.getDate();
    let year = date.getFullYear();

    if (month.length < 2)
        month = '0' + month;
    if (day.length < 2)
        day = '0' + day;

    return [year, month, day].join('-');
}

export default stocksRouter;
//module.exports = router;
