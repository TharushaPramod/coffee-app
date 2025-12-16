# Bean & Brew - Coffee Shop Website ☕

A fully responsive, static frontend website for "Bean & Brew" coffee shop, built using **React.js** and **Tailwind CSS**. This project showcases the shop's menu, ambiance, and services, and features a functional WhatsApp ordering system.

![Bean & Brew Hero Section](./src/assets/herosection.jpg)


## 📋 Project Overview
This project was created as part of the **Frontend Internship Assignment**.
**Objective:** Design a static React-based website that demonstrates frontend skills, UI/UX sense, and responsiveness without a backend.

### 🚀 Key Features
* **Responsive Design:** Fully optimized layout for Desktop, Tablet, and Mobile screens.
* **Hero Section:** immersive full-screen background with a welcoming tagline and call-to-action buttons.
* **Menu Showcase:** Interactive grid displaying coffee and pastry items with zoom effects.
* **Services:** Highlights amenities like Dine-in, Takeaway, and Wi-Fi.
* **Gallery:** A visual grid of the coffee shop's atmosphere.
* **WhatsApp Ordering System:** A custom form where users input their Name, Order Item, and Quantity. Submitting the form opens a pre-filled WhatsApp message to the shop owner.
* **Navigation:** Seamless multi-page routing using `react-router-dom`.

## 🛠️ Tech Stack
* **Framework:** [React.js](https://react.dev/)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Routing:** [React Router DOM](https://reactrouter.com/)
* **Icons:** [Lucide React](https://lucide.dev/)

## 📂 Project Structure
The project follows a component-based architecture organized as follows:

```text
coffee-app/
├── public/
├── src/
│   ├── assets/             # Images (Hero, Menu items, Gallery)
│   ├── components/         # Reusable UI Components
│   │   ├── Hero.jsx
│   │   ├── MenuGrid.jsx
│   │   └── Navbar.jsx
│   ├── Pages/              # Page Views
│   │   ├── About.jsx
│   │   ├── Contact.jsx    
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx
│   │   ├── Menu.jsx
│   │   └── Services.jsx
│   ├── App.jsx             # Main Routing Layout
│   ├── main.jsx            # Entry Point
│   └── index.css           # Tailwind Imports
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js



## ▶️ Run Locally

1. Clone the repo
   ```bash
   git clone https://github.com/TharushaPramod/coffee-app.git

2. cd coffee-app

3. npm install

4. npm start

## ▶️ Live Demo Video Link 

https://drive.google.com/file/d/1AsYQO72Tf78vTHmhU4Jj-feM0chFFFjU/view?usp=drive_link
