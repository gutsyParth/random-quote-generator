# Random Quote Generator 📝

A simple **React Random Quote Generator** that fetches high‑quality
quotes from the **API Ninjas Quotes API**.\
Users can generate a new quote and share it directly on **X (Twitter)**.

------------------------------------------------------------------------

## 🚀 Features

-   Fetches random quotes from an external API
-   Displays quote text and author
-   Reload icon to generate a new quote
-   Share quote directly on X (Twitter)
-   Clean and minimal UI
-   Built using React Hooks (`useState`, `useEffect`)

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   **React**
-   **JavaScript (ES6+)**
-   **API Ninjas Quotes API**
-   **Font Awesome Icons**
-   **CSS**

------------------------------------------------------------------------

## 📦 Installation & Setup

### 1️⃣ Clone the repository

``` bash
git clone https://github.com/your-username/random-quote-generator.git
cd random-quote-generator
```

### 2️⃣ Install dependencies

``` bash
npm install
```

### 3️⃣ Get API Key

Sign up at **https://api-ninjas.com/** and get your API key.

### 4️⃣ Create `.env` file

In the root of the project:

``` env
REACT_APP_API_NINJAS_KEY=your_api_key_here
```

⚠️ Restart the development server after adding `.env`.

------------------------------------------------------------------------

## ▶️ Run the project

``` bash
npm start
```

The app will run on:

    http://localhost:3000

------------------------------------------------------------------------

## 🧠 How It Works

-   `useState` stores the quote as an object:

``` js
{ text: "", author: "" }
```

-   `useEffect` fetches a quote when the component mounts
-   Clicking the reload icon fetches a new quote
-   Twitter icon opens a tweet with the current quote

------------------------------------------------------------------------

## 📸 Preview

> Minimal card layout with quote text, author, reload button, and share
> option.

------------------------------------------------------------------------

## ⚠️ Important Note

In **React 18 development mode**, `useEffect` may run twice due to
**StrictMode**.\
This is expected behavior and does **not** occur in production.

------------------------------------------------------------------------

## 🌟 Future Improvements

-   Category selection (wisdom, success, life)
-   Copy-to-clipboard button
-   Dark / light mode
-   Quote animations

------------------------------------------------------------------------

## 🙌 Acknowledgements

-   [API Ninjas](https://api-ninjas.com/)
-   [Font Awesome](https://fontawesome.com/)

------------------------------------------------------------------------

## 📄 License

This project is open‑source and free to use.
