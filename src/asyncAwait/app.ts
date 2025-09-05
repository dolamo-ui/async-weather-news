import https from 'https';

const WEATHER_API_KEY = '131f01e128b4925e8f00fe356f745551';
const NEWS_API_KEY = '1eaba43bf91d4ea084f7cb0025bac084';

const CITY = 'Gauteng'; // Your location


function handleError(context: string, err: unknown) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(` [${context} Error] ${message}`);
}


function httpsGet(url: string, headers = {}): Promise<string> {
  return new Promise((resolve, reject) => {
    const options = { headers };

    https.get(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
      res.on('error', reject);
    }).on('error', reject);
  });
}


async function fetchWeather(city: string) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;
  const data = await httpsGet(url);
  const parsed = JSON.parse(data);

  if (parsed.cod !== 200) {
    throw new Error(`Weather API error: ${parsed.message}`);
  }

  return parsed;
}


async function fetchNews() {
  const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWS_API_KEY}`;
  const headers = {
    'User-Agent': 'async-weather-news-app/1.0'
  };
  const data = await httpsGet(url, headers);
  const parsed = JSON.parse(data);

  if (parsed.status !== 'ok') {
    throw new Error(`News API error: ${parsed.message || 'Unknown error'}`);
  }

  return parsed;
}


async function run() {
  console.log(' Async/Await: Fetch weather and news');

  try {
    const weatherData = await fetchWeather(CITY);
    console.log(`  Weather in ${CITY}: ${weatherData.main.temp}°C, ${weatherData.weather[0].description}`);

    const newsData = await fetchNews();
    console.log('📰 Top 3 News Headlines:');
    newsData.articles.slice(0, 3).forEach((article: any, idx: number) => {
      console.log(`${idx + 1}. ${article.title}`);
    });

  } catch (err) {
    handleError('Main Chain', err);
  }

  console.log('\n Promise.all() with async/await');
  try {
    const [weather, news] = await Promise.all([fetchWeather(CITY), fetchNews()]);
    console.log(`  Weather (ALL): ${weather.main.temp}°C`);
    console.log(`📰 News (ALL): ${news.articles[0].title}`);
  } catch (err) {
    handleError('Promise.all', err);
  }

  console.log('\n Promise.race() with async/await');
  try {
    const result = await Promise.race([fetchWeather(CITY), fetchNews()]);

    if ((result as any).main) {
      console.log(` Fastest: Weather - ${(result as any).main.temp}°C`);
    } else if ((result as any).articles) {
      console.log(` Fastest: News - ${(result as any).articles[0].title}`);
    } else {
      console.log(' Fastest: Unknown data format:', result);
    }

  } catch (err) {
    handleError('Promise.race', err);
  }
}

run();
