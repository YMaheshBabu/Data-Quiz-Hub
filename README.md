# Data Analytics Quiz Hub

A responsive, simple-to-use quiz website with six topic areas and **20 questions in every topic (120 total)**.

## Topics
- Excel
- SQL
- Python
- Power BI
- Statistics
- Data Analytics

Each topic has 7 Basic, 7 Intermediate and 6 Advanced questions. The quiz includes instant feedback, explanations, a 30-second-per-question timer, score review, student demo login, progress stats and a local leaderboard.

## Run locally
Open `index.html` in a modern browser. No build tools or paid hosting are required.

## Publish free with GitHub Pages
1. Create a public repository on GitHub.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then Save.
6. Open the published Pages URL shown by GitHub.

## Important demo limitation
Student accounts and scores are stored in the current browser using localStorage. This is a front-end demonstration, not secure authentication or a shared online leaderboard. Do not use real or reused passwords. For real student accounts and a global leaderboard, connect a backend such as Firebase Authentication and Firestore with appropriate security rules; never store plaintext passwords or trust client-submitted scores.
