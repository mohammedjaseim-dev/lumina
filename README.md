# Lumina V2.0 - Premium Service Experience

![Lumina Preview](/public/vite.svg)

**Lumina** is a cinematic, high-end landing page and dashboard demonstration for a premium service platform. This project pushes the boundaries of standard booking layouts with immersive GSAP motion, glassmorphism, and a "luxury startup" aesthetic.

> **Design Philosophy**: "Premium Flow."
> The interface uses deep navy/black tones, electric cyan/violet accents, and continuous motion to guide the user.

## ✨ V2.0 Features

### 🎥 Motion & Effects
-   **Cinematic Hero**: Split-text headline reveal and parallax 3D mockup.
-   **Magnetic Interactions**: Buttons and links magnetically attract the cursor.
-   **Custom Cursor**: A lag-following dot/outline system for a fluid feel.
-   **Scroll Reveals**: Staggered cards and timeline animations using `ScrollTrigger`.
-   **Noise Overlay**: Subtle grain texture for depth.

### 🧠 Core Logic
-   **Booking Simulation**: A functional modal wizard that simulates the "Confirming -> In Queue -> Now Serving" status flow with real-time progress bars.
-   **Pricing Toggle**: Animated switch with number morphing logic (Monthly vs Yearly).

### 🗺️ Routes
-   `/` **Landing**: The main cinematic experience.
-   `/services`: A grid layout detailing the platform's capabilities.
-   `/dashboard`: A simulated "Admin" view with fake real-time charts and status indicators.

## 🛠 Tech Stack

-   **Frontend**: HTML5, Vanilla CSS3, Vanilla JS.
-   **Motion Engine**: [GSAP (GreenSock)](https://greensock.com/gsap/) + ScrollTrigger.
-   **Build Tool**: [Vite](https://vitejs.dev/).
-   **Fonts**: Outfit (Headings) + Inter (Body).

## 🚀 Usage

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Dev Server**
    ```bash
    npm run dev
    ```
    Access via `http://localhost:5173`.

3.  **Build**
    ```bash
    npm run build
    ```

## 🎨 Design System

-   **Colors**: `#050505` (Bg), `#00F0FF` (Cyan), `#7000FF` (Violet).
-   **Typography**: `Outfit` (Bold/800), `Inter` (Regular/400).
-   **Components**: Glass cards (`backdrop-filter: blur(30px)`), Glow gradients.

---
*V2.0 Update by [Your Name/Antigravity]*
