# MiniGroceryUi

```md
# Mini Grocery Order System – Frontend

## 📌 Overview
This repository contains the frontend implementation of the Mini Grocery Order System.
The frontend is built using **Angular 18 (Standalone Components)** and communicates with the backend via REST APIs.

The focus of the frontend is simplicity and correct API usage, not UI design.

---

## 🛠️ Tech Stack
- Angular 18 (Standalone Architecture)
- TypeScript
- Bootstrap (Basic Styling)
- HttpClient for API calls

---

## 📂 Project Structure

src/app  
├── pages  
│   └── products  
├── services  
│   ├── product.service.ts  
│   └── order.service.ts  
├── app.routes.ts  
├── app.config.ts  
└── app.component.ts  

---

## 🧩 Architecture Explanation
- **Components** handle UI rendering and user interaction
- **Services** handle API communication
- No business logic is implemented in the frontend
- Backend decides order success or failure

Angular standalone components are used, so there is no `AppModule`.

---

## 🔗 API Integration

### GET /api/Products
- Fetches product list
- Displays product name, price, and stock

### POST /api/Orders
- Triggered when user clicks "Place Order"
- Sends productId and quantity
- Displays success or failure message returned from backend

The POST API is verified using browser Network tab or Swagger, not a separate UI page.

---

## 🧠 State Handling
Each product maintains its own quantity state.
This prevents shared state issues when multiple products are displayed in a loop.

---

## 🎨 Styling
- Bootstrap is used for basic and clean UI
- No custom or advanced UI logic
- Focus is on functionality and clarity

---

## 🌐 CORS
The backend enables CORS to allow requests from `http://localhost:4200`.

---

## ▶️ How to Run
1. Install dependencies:
```bash
npm install

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.15.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
