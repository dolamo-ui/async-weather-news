my project includes three implementations of asynchronous



* Callback style → npm run callback
* promise style → npm run promise
* Async/Await style → npm run async





2\. Usage Instructions



\## How to Run

##### 

##### \### Callback Version

command

npm run callback





##### \### promise Version

command
npm run promises



##### \### Async/Await Version

command
npm run async







3.Learning Outcomes



\- Gained a solid understanding of asynchronous programming in JavaScript

\- Practiced implementing different async patterns:

  - Callbacks

  - Promises

  - Async/Await

\- Learned how to handle errors effectively in each style

\- Compared the readability and maintainability of each approach

\- Developed an understanding of how to fetch external data (e.g., weather, news) using asynchronous methods







4\. Sample Outputs

### \##Callback version



🚀 Running Callback Version

  Weather in Gauteng: 26.85°C, few clouds



📰 Top 3 News Headlines (US):

 1. Trump officials ask Supreme Court to quickly allow sweeping tariffs - The Washington Post

 2. Encouraged by Trump, Europeans plan to send troops to secure postwar Ukraine - The Washington Post

 3. Houston player wins $2M in Powerball drawing - KHOU



 Simulating deeper callback nesting...

 Still inside nested callbacks...





### Promise version



Promise chain: Fetch weather then news

🚀 Running promises Version

  Weather in Gauteng: 26.85°C, few clouds

📰 Top 3 News Headlines:

1\. Trump officials ask Supreme Court to quickly allow sweeping tariffs - The Washington Post

2\. Encouraged by Trump, Europeans plan to send troops to secure postwar Ukraine - The Washington Post

3\. Houston player wins $2M in Powerball drawing - KHOU



---

Promise.all(): Fetch weather + news simultaneously

  Weather in Gauteng: 26.85°C, few clouds

📰 Top 3 News Headlines:

1\. Trump officials ask Supreme Court to quickly allow sweeping tariffs - The Washington Post

2\. Encouraged by Trump, Europeans plan to send troops to secure postwar Ukraine - The Washington Post

3\. Houston player wins $2M in Powerball drawing - KHOU



Promise.race(): Get fastest response

Fastest result: Weather in Gauteng: 26.85°C, few clouds







#### Async/Await version



Async/Await: Fetch weather and news

🚀 Running asyncAwait Version

  Weather in Gauteng: 26.85°C, few clouds

📰 Top 3 News Headlines:

1\. Trump officials ask Supreme Court to quickly allow sweeping tariffs - The Washington Post

2\. Encouraged by Trump, Europeans plan to send troops to secure postwar Ukraine - The Washington Post

3\. Houston player wins $2M in Powerball drawing - KHOU



Promise.all() with async/await

  Weather (ALL): 26.85°C

📰 News (ALL): Trump officials ask Supreme Court to quickly allow sweeping tariffs - The Washington Post



Promise.race() with async/await

Fastest: Weather - 26.85°C



