# Playwright Special Locators Practice

This repository demonstrates the usage of **Playwright modern locators** such as:
- getByRole
- getByLabel
- getByPlaceholder
- getByText
- locator().filter()

## 📌 Project Purpose
The goal of this project is to practice writing **stable, readable, and maintainable UI tests**
using Playwright’s recommended locator strategies instead of brittle CSS/XPath selectors.

## 🧪 Test Scenario
- Navigate to Angular practice application
- Fill and submit a form using accessible locators
- Validate success message
- Navigate to Shop page
- Add a specific product to cart using filtered locators

## 🛠 Tech Stack
- Playwright
- JavaScript
- Node.js

## ▶️ How to Run Tests
```bash
npm install
npx playwright test
