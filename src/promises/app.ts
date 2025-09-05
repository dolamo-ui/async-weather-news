import https from 'https';

const WEATHER_API_KEY = '131f01e128b4925e8f00fe356f745551';
const NEWS_API_KEY = '1eaba43bf91d4ea084f7cb0025bac084';



const CITY = 'gauteng'; // enter your location


function handleError(context: string, err: Error) {
  console.error(` [${context} Error] ${err.message}`);
}


function httpsGet(url: string, headers = {}): Promise<string> {
  return new Promise((resolve, reject) => {
    const options = { headers };
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve(data));
      res.on('error', (err) => reject(err));
    }).on('error', (err) => reject(err));
  });
}


function fetchWeather(city: string): Promise<any> {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;
  return httpsGet(url)
    .then((data) => {
      const parsed = JSON.parse(data);
      if (parsed.cod !== 200) throw new Error(`Weather API error: ${parsed.message}`);
      return parsed;
    });
}


function fetchNews(): Promise<any> {
  const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWS_API_KEY}`;
  const headers = {
    'User-Agent': 'async-weather-news-app/1.0'
  };
  return httpsGet(url, headers)
    .then((data) => {
      const parsed = JSON.parse(data);
      if (parsed.status !== 'ok') throw new Error(`News API error: ${parsed.message || 'Unknown error'}`);
      return parsed;
    });
}


console.log(' Promise chain: Fetch weather then news');

fetchWeather(CITY)
  .then(weatherData => {
    console.log(`  Weather in ${CITY}: ${weatherData.main.temp}°C, ${weatherData.weather[0].description}`);
    return fetchNews(); // Chain the next call
  })
  .then(newsData => {
    console.log('📰 Top 3 News Headlines:');
    newsData.articles.slice(0, 3).forEach((article: any, idx: number) => {
      console.log(`${idx + 1}. ${article.title}`);
    });
  })
  .catch(err => {
    handleError('Main Chain', err);
  })
  .finally(() => {
    console.log('\n---');
    
    console.log(' Promise.all(): Fetch weather + news simultaneously');

    Promise.all([fetchWeather(CITY), fetchNews()])
      .then(([weather, news]) => {
        console.log(`  Weather in ${CITY}: ${weather.main.temp}°C, ${weather.weather[0].description}`);
        console.log('📰 Top 3 News Headlines:');
        news.articles.slice(0, 3).forEach((article: any, idx: number) => {
          console.log(`${idx + 1}. ${article.title}`);
        });
      })
      .catch(err => handleError('Promise.all', err))
      .finally(() => {
        console.log('\n Promise.race(): Get fastest response');

        Promise.race([fetchWeather(CITY), fetchNews()])
          .then(result => {
            if (result.main) {
              

              console.log(` Fastest result: Weather in ${CITY}: ${result.main.temp}°C, ${result.weather[0].description}`);
            } else if (result.articles) {
             

              console.log(' Fastest result: News Headlines:');
              result.articles.slice(0, 3).forEach((article: any, idx: number) => {
                console.log(`${idx + 1}. ${article.title}`);
              });
            } else {
              console.log(' Fastest result in unknown format:', result);
            }
          })
          .catch(err => handleError('Promise.race', err));
      });
  });
