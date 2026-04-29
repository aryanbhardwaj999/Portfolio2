# Portfolio Project Guide

This is a premium single-page React portfolio website inspired by the Simone React template. It uses React 18, Bootstrap 5, Sass, and Framer Motion.

## 🚀 How to Run

### In VS Code
1.  Open the project folder in VS Code.
2.  Open the terminal (`Ctrl + ~`).
3.  Install dependencies (if you haven't already):
    ```bash
    npm install
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```
5.  Open the link shown in the terminal (usually `http://localhost:5173`) in your browser.

### In Terminal (General)
1.  Navigate to the project directory:
    ```bash
    cd "path/to/brother portfolio"
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    npm run dev
    ```

## 🛠️ Tech Stack & Dependencies

-   **React 18**: The core library.
-   **Vite**: Fast build tool and development server.
-   **Bootstrap 5**: CSS framework for layout and components (`react-bootstrap` is also installed).
-   **Sass**: For custom styling and variables.
-   **Framer Motion**: For smooth animations (`framer-motion`).
-   **Typewriter Effect**: For the typing animation in the Hero section (`typewriter-effect`).
-   **React Icons**: For icons (`react-icons`).

## 📂 Project Structure & Customization

### 1. Global Styles & Colors
-   **File**: `src/styles/variables.scss`
-   **What to change**: 
    -   `$primary-color`: Change the main accent color (currently Teal).
    -   `$dark-bg`: Change the background color.
    -   `$font-family-base`: Change the main font.
-   **File**: `src/styles/global.scss`
    -   Contains global resets, typography, and button styles.

### 2. Navbar
-   **File**: `src/components/Navbar.jsx`
-   **What to change**:
    -   `navLinks`: Update the menu items.
    -   `SIMONE` brand name.

### 3. Hero Section (Home)
-   **File**: `src/components/Hero.jsx`
-   **What to change**:
    -   **Background Image**: Change the URL in the `style` prop of the `section` tag.
    -   **Name**: Change "Simone Doe".
    -   **Typing Text**: Update the `strings` array in the `Typewriter` component.

### 4. About Section
-   **File**: `src/components/About.jsx`
-   **What to change**:
    -   **Image**: Update the `src` of the `img` tag.
    -   **Bio**: Update the text content inside `p` tags.
    -   **Personal Info**: Update the lists (Name, Email, Age, From).

### 5. Skills Section
-   **File**: `src/components/Skills.jsx`
-   **What to change**:
    -   `skillsLeft` and `skillsRight` arrays: Update the skill names and percentage values.

### 6. Services Section
-   **File**: `src/components/Services.jsx`
-   **What to change**:
    -   `services` array: Update icons, titles, and descriptions.

### 7. Portfolio Section
-   **File**: `src/components/Portfolio.jsx`
-   **What to change**:
    -   `projects` array: Add your own projects. Each project needs:
        -   `id`: Unique number.
        -   `title`: Project name.
        -   `category`: Must match one of the filter buttons.
        -   `image`: URL to project screenshot.
        -   `description`: Details about the project.
    -   **Categories**: Update the filter buttons array `['All', 'Web', 'React', 'UI']` if you have different categories.

### 8. Contact Section
-   **File**: `src/components/Contact.jsx`
-   **What to change**:
    -   **Contact Info**: Update Address, Email, Phone.
    -   **Social Icons**: Update the `href` in the social links.
    -   **Email Integration**: Uncomment and configure `emailjs` in the `handleSubmit` function to make the form functional.

### 9. Footer
-   **File**: `src/components/Footer.jsx`
-   **What to change**:
    -   Copyright text and "Designed by" text.

## 🎨 Polishing & Tips

-   **Images**: For a production site, replace the Unsplash URLs with local images in the `src/assets` folder and import them like `import myImage from '../assets/my-image.jpg'`.
-   **Deployment**: To build for production, run `npm run build`. The output will be in the `dist` folder, which you can upload to Netlify, Vercel, or GitHub Pages.

