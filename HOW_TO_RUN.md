# AgriRent - Agriculture Equipment Rental Management System

This is a modern, animated web application built with React, Vite, Framer Motion, and Lucide React. It now includes a simple PHP backend API.

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm (comes with Node.js)
- [PHP](https://www.php.net/) (v7.4 or higher recommended)

## How to Run Locally

1. **Open your terminal** and navigate to the project directory:
   ```bash
   cd d:\Share\agri-rent
   ```

2. **Install dependencies** (if you haven't already):
   ```bash
   npm install
   ```

3. **Start the React development server** (Frontend):
   ```bash
   npm run dev
   ```

4. **Start the PHP API server** (Backend):
   Open a new terminal window, navigate to the project directory, and run:
   ```bash
   cd api
   php -S localhost:8000
   ```

5. **View the website**:
   Open your browser and navigate to the URL shown in your first terminal (usually `http://localhost:5173`).
   The PHP API will be available at `http://localhost:8000/equipment.php`.

## How to Push to Your GitHub

Since I cannot directly push to your personal GitHub account (as it requires your credentials), please follow these steps to push the project to your GitHub:

1. **Go to GitHub** (https://github.com) and log in.
2. **Create a new repository** by clicking the "+" icon in the top right and selecting "New repository". Name it `agri-rent` (or anything you prefer). Do not initialize it with a README, .gitignore, or license.
3. **Open your terminal** in the project directory (`d:\Share\agri-rent`) and run the following commands:

   ```bash
   git add .
   git commit -m "Initial commit: AgriRent website"
   git branch -M main
   git remote add origin https://github.com/Ashmisti/agri-rent.git
   git push -u origin main
   ```
   *(Make sure to replace `agri-rent` with your actual GitHub repo name if you named it differently).*

## Technologies Used
- React + Vite
- Framer Motion (for smooth animations)
- Lucide React (for beautiful icons)
- Vanilla CSS (for glassmorphism and modern UI design)
