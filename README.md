## Real-Time STOCK Exchange Data
This API was developed with NODE.Js.
This API makes HTTP calls to Tiingo APIs to collect the real time stock exchange data.
Learn more about [Tiingo](https://www.tiingo.com/)

## Obtain API Keys
Tiingo API Key:
Visit Tiingo.
Sign up or log in to your account.
Generate an API key and update the TINGO_AUTH_KEY field in the .env file.

## Search Tickers

https://api.tiingo.com/tiingo/utilities/search?query=aapl&token=<<token>>


## Latest Price list for a stock

https://api.tiingo.com/tiingo/daily/aapl/prices?token=<<token>>


## Historical Price list for a stock

https://api.tiingo.com/tiingo/daily/aapl/prices?startDate=2024-1-1&endDate=2025-1-1&resampleFreq=monthly&token=<<token>>