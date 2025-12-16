# Bean & Brew - Coffee Shop Website ☕

A fully responsive, static frontend website for a Coffee Shop built using **React.js** and **Tailwind CSS**. This project showcases the shop's menu, services, ambiance, and facilitates orders via a WhatsApp integration.

## 📋 Project Assignment
[cite_start]This project was created as part of the **Frontend Internship Assignment**[cite: 1].
[cite_start]**Objective:** Design a static React-based Coffee Shop website with specific sections and a functional WhatsApp ordering system[cite: 4, 39].

## 🚀 Features

* [cite_start]**Responsive Design:** Fully optimized for Desktop, Tablet, and Mobile devices[cite: 46].
* [cite_start]**Hero Section:** immersive background with a welcoming tagline[cite: 8, 11].
* [cite_start]**Menu Showcase:** Display of coffee and pastry items with images, descriptions, and prices[cite: 16, 17].
* [cite_start]**Services:** Highlights amenities like Dine-in, Takeaway, and Wi-Fi[cite: 22, 25].
* [cite_start]**Image Gallery:** A curated grid of high-quality images[cite: 31, 33].
* [cite_start]**WhatsApp Ordering System:** Users can fill out a form (Name, Item, Quantity) which opens a pre-filled WhatsApp message to the shop owner[cite: 5, 40, 41].
* [cite_start]**Contact Info:** Includes Google Map embed, address, phone, and email details[cite: 34, 38].
* **Routing:** Seamless page navigation using `react-router-dom`.

## 🛠️ Tech Stack

* [cite_start]**Frontend Library:** React.js [cite: 43]
* [cite_start]**Styling:** Tailwind CSS [cite: 44]
* **Routing:** React Router DOM
* **Icons:** Lucide React
* **Build Tool:** Vite

## 📂 Folder Structure
[cite_start]The project follows an organized folder structure[cite: 58]:

```text
src/
├── assets/         # Images (Hero, Menu items, Gallery)
├── components/     # Reusable components (Navbar, Footer, MenuGrid)
├── Pages/          # Individual Page components
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Gallery.jsx
│   ├── Menu.jsx
│   └── Services.jsx
├── App.jsx         # Main application routing
└── main.jsx        # Entry point
