import https from 'https';

const WEATHER_API_KEY = '131f01e128b4925e8f00fe356f745551';
const NEWS_API_KEY = '1eaba43bf91d4ea084f7cb0025bac084';

const CITY = 'Gauteng'; //enter your loaction here


function handleError(context: string, err: Error) {
  console.error(` [${context} Error] ${err.message}`);
}


function fetchWeather(city: string, callback: (err: Error | null, data?: any) => void) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;

  https.get(url, (res) => {
    let data = '';

    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      try {
        const parsed = JSON.parse(data);
        if (parsed.cod !== 200) {
          callback(new Error(`Weather API error: ${parsed.message}`));
        } else {
          callback(null, parsed);
        }
      } catch (err) {
        callback(err as Error);
      }
    });
  }).on('error', (err) => callback(err));
}


function fetchNews(callback: (err: Error | null, data?: any) => void) {
  const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWS_API_KEY}`;
  const options = {
    headers: {
      'User-Agent': 'async-weather-news-app/1.0',
    }
  };

  https.get(url, options, (res) => {
    let data = '';

    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      try {
        const parsed = JSON.parse(data);
        if (parsed.status !== 'ok') {
          callback(new Error(`News API error: ${parsed.message || 'Unknown error'}`));
        } else {
          callback(null, parsed);
        }
      } catch (err) {
        callback(err as Error);
      }
    });
  }).on('error', (err) => callback(err));
}


console.log('📡 Fetching weather and news using callbacks...\n');

fetchWeather(CITY, (weatherErr, weatherData) => {
  if (weatherErr) {
    handleError('Weather', weatherErr);
    return;
  }

  console.log(`  Weather in ${CITY}: ${weatherData.main.temp}°C, ${weatherData.weather[0].description}\n`);

  fetchNews((newsErr, newsData) => {
    if (newsErr) {
      handleError('News', newsErr);
      return;
    }

    console.log('📰 Top 3 News Headlines (US):');
    newsData.articles.slice(0, 3).forEach((article: any, index: number) => {
      console.log(` ${index + 1}. ${article.title}`);
    });

    
    setTimeout(() => {
      console.log('\n Simulating deeper callback nesting...');
      setTimeout(() => {
        console.log(' Still inside nested callbacks...');
      }, 1000);
    }, 1000);
  });
});
