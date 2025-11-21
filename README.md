# Hello World - i18n Demo

A simple "Hello World" application demonstrating internationalization (i18n) with language toggle between English and French.

## Features

- 🌍 Internationalization support
- 🇺🇸 English translation
- 🇫🇷 French translation
- 🔄 Language toggle buttons
- 🎨 Modern, responsive UI

## How to Run

Simply open `index.html` in your web browser. No build process or server required!

## Technologies Used

- **i18next** - Popular internationalization framework
- Vanilla JavaScript
- HTML5 & CSS3

## Project Structure

- `index.html` - Main HTML file with the UI
- `app.js` - JavaScript with i18next integration and language toggle logic

## How It Works

The application uses **i18next** library to:
1. Store translations for multiple languages in a structured format
2. Manage the current language state
3. Provide translation functions (`i18next.t()`)
4. Handle language changes with callbacks

The app updates all DOM elements with `data-i18n` attributes when the language changes.

Click the language buttons to toggle between English and French!

