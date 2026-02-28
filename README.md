# Form Widget Platform

A modern, responsive web application for creating and managing form widgets. Built with React and Vite, this platform allows users to design forms, collect responses, and visualize data seamlessly, with built-in support for embedding forms into other websites.

## 🚀 Features

- **User Authentication**: Secure Login and Registration system using Firebase Authentication (managed via `AuthContext`).
- **Dashboard Hub**: A comprehensive dashboard (`Dashboard.jsx`) to oversee all created forms and general statistics.
- **Form Creation**: An intuitive interface (`CreateForm.jsx`) to design custom forms with various field types.
- **Response Management**: Dedicated sections to view, manage, and analyze form submissions (`ResponsesHome.jsx`, `FormResponses.jsx`).
- **Data Analytics & Visualization**: Visual representation of form responses using interactive charts powered by Chart.js (`Analytics.jsx`).
- **Embed Code Generation**: Easily embed your created forms into any external website with auto-generated code snippets (`EmbedCode.jsx`).
  - **Widget Script (`public/widget.js`)**: A standalone JavaScript widget served statically that connects directly to Firebase to dynamically render forms on any external webpage and submit responses securely.
  - **Embed Demo (`demo/index.html`)**: A provided sample showcasing how the widget injects a fully functional form into an external HTML structure using a simple script tag.
- **Modern Layout system**: A fully responsive structural layout including a `Navbar`, `Sidebar`, and a centralized `RootLayout`.

## 🛠️ Technology Stack

This project leverages modern frontend and backend-as-a-service technologies:

### Core
* **[React](https://react.dev/) (v19)**: Latest features and optimized rendering structure.
* **[Vite](https://vitejs.dev/)**: Next-generation lightning-fast frontend tooling and development server.
* **[React Router DOM](https://reactrouter.com/) (v7)**: Client-side routing for seamless navigation and protected routes.

### Styling & UI
* **[Tailwind CSS](https://tailwindcss.com/) (v4)**: A utility-first CSS framework for rapid UI development and modern styling.

### Backend & Database
* **[Firebase](https://firebase.google.com/) (v12)**: Used for both Authentication and Cloud Firestore database to store forms and user responses securely.

### Data Visualization
* **[Chart.js](https://www.chartjs.org/) & [react-chartjs-2](https://react-chartjs-2.js.org/)**: Used to create interactive charts that visualize form responses, helping users quickly see trends and statistics. Integrated within the Analytics page to show forms vs responses distribution.

### Code Quality
* **ESLint**: Configured to ensure high code quality and enforce React best practices.

## 📁 Project Structure

```text
├── demo/
│   └── index.html  # Example of how to embed the form widget externally
├── public/
│   └── widget.js   # Standalone widget script for external form embedding
├── src/
│   ├── assets/     # Static assets (images, icons)
│   ├── components/ # Reusable UI components (Navbar, Sidebar, RootLayout, EmbedCode)
│   ├── context/    # React Context providers (AuthContext for user state)
│   ├── firebase/   # Firebase initialization and configuration (config.js, firestore.js)
│   ├── pages/      # Main application pages (Dashboard, CreateForm, Analytics, etc.)
│   ├── App.jsx     # Root component with routing configuration
│   ├── index.css   # Global styles and Tailwind directives
│   └── main.jsx    # Application entry point
```


## How it works
```
User -> Dashboard -> Create Form -> Save to Firebase
                        |
                        v
                   Embed Code -> External Website
                        |
                        v
                  User Responses -> Analytics Page
```

## 💻 Getting Started

### Prerequisites

- Node.js installed on your machine.
- A Firebase account and project set up.

### Installation

1. **Clone the repository** (if applicable) or download the source code.
2. **Navigate into the directory**:
   ```bash
   cd form-widget-platform
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up Firebase configuration**:
   Ensure you substitute your Firebase project credentials correctly inside the `src/firebase/config.js` and `public/widget.js` files.
5. **Start the development server**:
   ```bash
   npm run dev
   ```

### Testing the Embedded Form

To test how a form behaves on an external site:
1. Ensure the development server is running (`npm run dev`).
2. Obtain a valid `formId` from your data or dashboard.
3. Replace the placeholder form ID (`"QLPnshmqBzEo7hY1gFtK"`) inside `demo/index.html` with your actual `formId`.
4. Open `demo/index.html` in your browser. You should see the form render correctly and be fully functional for submissions.

### Building for Production

To create an optimized production build:
```bash
npm run build
```
You can then preview the build behavior locally using:
```bash
npm run preview
```

### Images for the UI

- Dashboard:
![alt text](image.png)

- Form Builder:
![alt text](image-1.png)

- Widget Preview:
![alt text](image-2.png)

- Embed in Action:
![alt text](image-3.png)



## ✨ Self-Initiated Improvements

Beyond the required features, I implemented four additional improvements to make the platform more robust, user-friendly, and production-ready:

1. Standalone Widget Script (public/widget.js)

   * What: A small, embeddable JavaScript file that allows any external website to render the created form dynamically.

   * Why: Makes forms easy to distribute and embed without requiring the user to copy full HTML/CSS manually.

   * Problem solved: Simplifies deployment and ensures consistent form behavior across different websites.

2. Embed Demo Page (demo/index.html)

   * What: A ready-made HTML page demonstrating how to embed and render the form widget externally.

   * Why: Provides a visual example of the widget in action, showing how it integrates with external sites.

   * Problem solved: Helps users and reviewers quickly verify the functionality without extra setup.

3. Data Analytics & Visualization (Analytics.jsx)

   * What: Interactive charts that show submission trends, response distribution, and form performance using Chart.js.

   * Why: Enables users to gain insights directly from the dashboard rather than manually analyzing raw data.

   * Problem solved: Improves decision-making and monitoring by presenting submission data in an intuitive visual format.

4. Live Form Preview While Building

   * What: Users can see a real-time preview of their form as they add or edit fields.

   * Why: Improves usability and reduces trial-and-error, making the form creation process faster and more intuitive.

   * Problem solved: Helps users understand how the final form will appear and behave before embedding it externally.