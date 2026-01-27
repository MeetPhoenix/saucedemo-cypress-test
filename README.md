# SauceDemo Automation Test Project

## 📌 Project Overview

This project is an end-to-end UI automation test suite for **[https://www.saucedemo.com/](https://www.saucedemo.com/)** built using **Cypress (v15.9.0)** and the **Page Object Model (POM)** design pattern.

The goal of this project is to demonstrate:

* Strong QA automation fundamentals
* Clean and maintainable test architecture
* Real-world test coverage (positive & negative scenarios)
* CI/CD integration using **GitHub Actions**

This project was implemented as part of a **QA Automation Assessment**.

---

## 🛠️ Tech Stack

* **Test Framework:** Cypress
* **Language:** JavaScript
* **Design Pattern:** Page Object Model (POM)
* **CI/CD:** GitHub Actions
* **Application Under Test:** SauceDemo

---

## 📂 Project Structure

```
cypress/
├── e2e/
│   ├── login.cy.js        # Login tests (positive & negative)
│   ├── logout.cy.js      # Logout tests
│   └── product.cy.js       # Product selection, cart, checkout & order confirmation
│
├── pages/
│   ├── LoginPage.js
│   ├── logoutPage.js
│   └── ProductsPage.js
│
├── support/
│   ├── commands.js        # Custom Cypress commands
│   └── e2e.js
│
.github/
└── workflows/
    └── cypress-tests.yml  # GitHub Actions CI pipeline

package.json
README.md
```

---

## 🧩 Design Pattern: Page Object Model (POM)

Each application page has its own class containing:

* Page-specific selectors
* Reusable actions
* Page-level assertions

This approach:

* Improves readability
* Reduces duplication
* Makes tests easier to maintain and scale

---

## ▶️ Running Tests Locally

### 1️⃣ Install dependencies

```
npm install
```

### 2️⃣ Open Cypress Test Runner

```
npx cypress open
```

### 3️⃣ Run tests headlessly

```
npx cypress run
```

---

## 🤖 Running Tests on GitHub (CI)

This project is configured to run automatically using **GitHub Actions**.

### Trigger Conditions

* Push to `main` branch
* Pull request to `main` branch

### CI Workflow Includes

* Node.js setup (pinned for Cypress compatibility)
* Dependency installation
* Headless Cypress test execution

Workflow file:

```
.github/workflows/cypress-tests.yml
```

---


## 👤 Author

**Phoenix**
Senior SDET/QA Automation Engineer

---

## ✅ Conclusion

This project demonstrates a practical, maintainable, and CI-ready approach to UI automation testing using Cypress. It reflects real-world QA automation practices and is structured for team collaboration and scalability.

