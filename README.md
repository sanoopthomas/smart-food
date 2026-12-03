# Smart Food and Medication-Aware Diet Recommendation System – Front-end sample

Static front end (HTML5, CSS3, JavaScript, Bootstrap 5) for the project plan screens.
Open `index.html` in a browser (internet needed for the Bootstrap CDN). Any email/password logs in.

| Page | Plan module |
|---|---|
| index.html | Login / Register |
| profile.html | Health & Med Profile |
| meals.html | Food Recommender + Drug-Food Checker |
| recipes.html | Ingredient recipe search |
| tracker.html | Nutrition & Logs |
| assistant.html | AI Wellness Assistant (mock replies) |
| admin.html | Admin Panel |

Data is mock (js/app.js) and saved in localStorage. For the Flask version, replace the FOODS/MEDS arrays and
localStorage calls with fetch() calls to Flask routes backed by MySQL, and move HTML into Jinja templates.
Educational use only, not medical advice.
