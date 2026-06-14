# Integrating With HubSpot I: Foundations Practicum

A Node.js application that integrates with HubSpot's CRM API to display and create **Video Game** custom object records.

## Custom Object List View

🔗 [View Video Games Custom Object](https://app.hubspot.com/contacts/YOUR_ACCOUNT_ID/objects/YOUR_CUSTOM_OBJECT_ID/views/all/list)

> **Replace** `YOUR_ACCOUNT_ID` and `YOUR_CUSTOM_OBJECT_ID` with your actual HubSpot test account values.

---

## Custom Object Properties

| Property  | Type   | Description              |
|-----------|--------|--------------------------|
| name      | string | Name of the video game   |
| publisher | string | Publisher of the game    |
| price     | number | Price of the game (USD)  |

---

## Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy `.env.sample` to `.env` and fill in your values:
```bash
cp .env.sample .env
```

Edit `.env`:
```
PRIVATE_APP_ACCESS_TOKEN=your-private-app-token
CUSTOM_OBJECT_TYPE=2-XXXXXXX
```

### 4. Run the app
```bash
node index.js
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Routes

| Method | Route          | Description                          |
|--------|----------------|--------------------------------------|
| GET    | `/`            | Homepage — displays all game records |
| GET    | `/update-cobj` | Form to add a new game record        |
| POST   | `/update-cobj` | Submits form and creates CRM record  |

---

## Tech Stack

- Node.js + Express
- Axios (HTTP requests)
- Pug (templating)
- dotenv (environment variables)
- HubSpot CRM API v3
