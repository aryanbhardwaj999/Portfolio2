# Rajat Bhardwaj Portfolio - Complete Guide

This guide explains how to manage and customize every aspect of your portfolio website.

---

## Table of Contents
1. [Project Structure](#project-structure)
2. [Adding Your CV/Resume](#adding-your-cvresume)
3. [Changing Personal Details](#changing-personal-details)
4. [Adding/Editing Projects](#addingediting-projects)
5. [Modifying Skills](#modifying-skills)
6. [Updating Services](#updating-services)
7. [Editing Resume/Education Section](#editing-resumeeducation-section)
8. [Managing Testimonials](#managing-testimonials)
9. [Updating Contact Information](#updating-contact-information)
10. [Changing Colors & Styling](#changing-colors--styling)
11. [Social Media Links](#social-media-links)
12. [Hero Section Customization](#hero-section-customization)
13. [Building & Deploying](#building--deploying)

---

## Project Structure

```
brother portfolio/
├── public/                 # Static files
│   ├── cv.pdf             # Your resume file
│   └── vite.svg           # Favicon
├── src/
│   ├── components/        # All page sections
│   │   ├── Navbar.jsx     # Navigation bar
│   │   ├── Hero.jsx       # Landing/intro section
│   │   ├── About.jsx      # About me section
│   │   ├── Services.jsx   # Services offered
│   │   ├── Resume.jsx     # Education & experience
│   │   ├── Skills.jsx     # Skills progress bars
│   │   ├── Portfolio.jsx  # Projects showcase
│   │   ├── Testimonials.jsx # Client reviews
│   │   ├── Contact.jsx    # Contact form & info
│   │   └── Footer.jsx     # Footer copyright
│   ├── styles/
│   │   ├── global.scss    # Global styles
│   │   └── variables.scss # Color variables
│   ├── App.jsx            # Main app component
│   └── main.jsx           # Entry point
├── package.json           # Dependencies
└── index.html            # HTML template
```

---

## Adding Your CV/Resume

### Option 1: PDF File (Recommended)
1. Go to the `public/` folder
2. Delete the existing `cv.pdf` file (it's just a placeholder)
3. Copy your actual resume PDF file into `public/`
4. Rename it to exactly `cv.pdf`

### Option 2: Link to External CV
If you want to link to a Google Drive, Dropbox, or other external link:

Open `src/components/About.jsx` and change line 33:
```jsx
// From:
<a href="/cv.pdf" download className="btn btn-primary rounded-pill px-5">Download CV</a>

// To (example with Google Drive):
<a href="https://drive.google.com/file/d/YOUR_FILE_ID/view" target="_blank" className="btn btn-primary rounded-pill px-5">View CV</a>
```

Also update the button in `src/components/Skills.jsx` line 62:
```jsx
<a href="/cv.pdf" ... >Download CV</a>
```

---

## Changing Personal Details

### Hero Section (Name & Location)
File: `src/components/Hero.jsx`

- **Line 35**: Change your name
  ```jsx
  I'm <span className="text-primary">Rajat Bhardwaj</span>
  ```

- **Line 40**: Change typewriter text (location/roles)
  ```jsx
  strings: ['based in Jaipur, Rajasthan, India.', 'a Web Developer.', 'a Freelancer.'],
  ```

### About Section
File: `src/components/About.jsx`

- **Line 16**: Title with your name
  ```jsx
  I'm <span className="text-primary">Rajat Bhardwaj,</span> a Web Developer
  ```

- **Lines 17-22**: Bio paragraphs

- **Lines 27-30**: Personal info (Name, Email, Age, Location)
  ```jsx
  <li><strong>Name:</strong> Rajat Bhardwaj</li>
  <li><strong>Email:</strong> <span>chat@rajat.com</span></li>
  <li><strong>Age:</strong> <span>28 Years</span></li>
  <li><strong>From:</strong> <span>Jaipur, Rajasthan, India</span></li>
  ```

- **Lines 40-55**: Statistics (Years Experience, Happy Clients, Projects, Awards)
  ```jsx
  <h1>10+</h1><p>Years Experience</p>
  <h1>250+</h1><p>Happy Clients</p>
  <h1>650+</h1><p>Projects Done</p>
  <h1>38</h1><p>Get Awards</p>
  ```

### Navbar Brand
File: `src/components/Navbar.jsx` - Line 59:
```jsx
<Navbar.Brand href="#home" className="fw-bold fs-3 text-white">
  RAJAT
</Navbar.Brand>
```

### Footer Copyright
File: `src/components/Footer.jsx` - Line 11:
```jsx
&copy; 2025 <span className="text-white fw-bold">Rajat Bhardwaj</span>. All Rights Reserved.
```

### Page Title
File: `index.html` - Line 7:
```html
<title>Rajat Bhardwaj - Personal Portfolio</title>
```

---

## Adding/Editing Projects

File: `src/components/Portfolio.jsx`

Projects are stored in the `projects` array starting at line 6:

```javascript
const projects = [
  {
    id: 1,
    title: 'Project 1',
    category: 'Web',        // Options: 'Web', 'React', 'UI'
    image: 'https://images.unsplash.com/...',  // Image URL
    description: 'A full-stack web application built with React and Node.js.'
  },
  // ... more projects
];
```

### To Add a New Project:
1. Add a new object to the array with a unique `id`
2. Choose a category: `'All'`, `'Web'`, `'React'`, or `'UI'`
3. Add an image URL (from Unsplash or your own)
4. Write a description

### Image Sources:
- **Unsplash**: Use direct image URLs like `https://images.unsplash.com/photo-...`
- **Local Images**: Place images in `public/` folder and use `/your-image.jpg`

### Example Adding a Project:
```javascript
{
  id: 7,
  title: 'My Awesome App',
  category: 'React',
  image: '/my-app-screenshot.jpg',  // Local image in public folder
  description: 'A fitness tracking app built with React Native and Firebase.'
}
```

---

## Modifying Skills

File: `src/components/Skills.jsx`

Skills are in two arrays (left and right columns):

```javascript
const skillsLeft = [
  { title: 'Web Design', percentage: 65 },
  { title: 'HTML/CSS', percentage: 95 },
  { title: 'JavaScript', percentage: 80 },
];

const skillsRight = [
  { title: 'React JS', percentage: 70 },
  { title: 'Angular Js', percentage: 60 },
  { title: 'Bootstrap', percentage: 99 },
];
```

### To Add/Edit Skills:
1. Modify the existing objects or add new ones
2. `title`: Skill name
3. `percentage`: Number from 0-100

---

## Updating Services

File: `src/components/Services.jsx`

Services are in the `services` array starting at line 33:

```javascript
const services = [
  {
    icon: <FaPalette />,        // Choose from react-icons
    title: 'Graphic Design',
    description: 'Your service description here.'
  },
  // ... more services
];
```

### Available Icons (import at top):
```javascript
import { FaPalette, FaDesktop, FaPencilRuler, FaPaintBrush, FaChartArea, FaBullhorn } from 'react-icons/fa';
```

Browse more icons at: https://react-icons.github.io/react-icons/icons?name=fa

### To Add New Icons:
1. Import additional icons at the top
2. Use them in your service object

---

## Editing Resume/Education Section

File: `src/components/Resume.jsx`

### Education (lines 21-40):
```javascript
const education = [
  {
    year: '2000 - 2004',
    degree: 'Computer Science',
    university: 'International University',
    description: 'Your description here.'
  },
  // ... more education items
];
```

### Experience (lines 42-61):
```javascript
const experience = [
  {
    year: '2012 - 2013',
    degree: 'Jr. UI UX Designer',    // This is actually the job title
    university: 'Themeforest',         // This is the company
    description: 'Your description here.'
  },
  // ... more experience items
];
```

---

## Managing Testimonials

File: `src/components/Testimonials.jsx`

Testimonials array starts at line 6:

```javascript
const testimonials = [
  {
    name: 'Dennis Jacques',
    role: 'User from USA',
    text: 'Testimonial text here.',
    image: 'https://images.unsplash.com/photo-...'  // Profile photo URL
  },
  // ... more testimonials
];
```

### To Add Testimonials:
1. Add a new object to the array
2. Use Unsplash for placeholder avatars or real client photos
3. Keep images square/circular for best appearance

---

## Updating Contact Information

File: `src/components/Contact.jsx`

### Address (lines 47-50):
```jsx
<p className="mb-5 text-white">
  Jaipur, Rajasthan,<br />
  India
</p>
```

### Phone Numbers (lines 57-58):
```jsx
<p className="text-white mb-0">(060) 444 434 444</p>
<p className="text-white mb-0">(060) 555 545 555</p>
```

### Email (line 67):
```jsx
<p className="text-white mb-0">chat@rajat.com</p>
```

### Contact Form
The contact form currently shows an alert when submitted. To make it actually send emails:

**Option 1: Formspree (Easiest)**
1. Go to https://formspree.io/
2. Create a form and get your endpoint URL
3. Update the `handleSubmit` function to POST to Formspree

**Option 2: EmailJS**
1. Sign up at https://www.emailjs.com/
2. Install EmailJS: `npm install emailjs-com`
3. Configure with your service ID, template ID, and user ID

---

## Social Media Links

File: `src/components/Contact.jsx` - Lines 74-90:

```javascript
{[
  { icon: <FaInstagram />, url: 'https://instagram.com/yourusername' },
  { icon: <FaFacebookF />, url: 'https://facebook.com/yourusername' },
  { icon: <FaGithub />, url: 'https://github.com/yourusername' },
  { icon: <FaLinkedinIn />, url: 'https://linkedin.com/in/yourusername' },
  { icon: <FaTwitter />, url: 'https://twitter.com/yourusername' }
].map((item, index) => (
  <a 
    key={index} 
    href={item.url} 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-white fs-5 transition-all hover-primary"
  >
    {item.icon}
  </a>
))}
```

### To Change Social Links:
Replace `yourusername` with your actual social media usernames/URLs.

### To Add/Remove Platforms:
Modify the array - add new objects with different icons from `react-icons/fa`

---

## Changing Colors & Styling

### Primary Color (Teal/Green)
File: `src/styles/variables.scss` - Line 2:
```scss
$primary-color: #20c997;  // Change this hex code
```

Common alternatives:
- Blue: `#007bff`
- Red: `#dc3545`
- Purple: `#6f42c1`
- Orange: `#fd7e14`

### Background Colors
```scss
$dark-bg: #000000;              // Main background
$dark-bg-secondary: #111418;    // Cards/sections
```

### Section Padding
```scss
$section-padding: 5rem 0;  // Top/bottom padding for sections
```

### Font Families
```scss
$font-family-base: 'Poppins', sans-serif;      // Body text
$font-family-heading: 'Montserrat', sans-serif; // Headings
```

### Changing Fonts:
1. Go to https://fonts.google.com/
2. Select your fonts
3. Update the import URL in `src/styles/global.scss` line 3
4. Update the font variables in `variables.scss`

---

## Hero Section Customization

File: `src/components/Hero.jsx`

### Background Image
Line 10 - Change the URL:
```jsx
backgroundImage: 'url(https://images.unsplash.com/photo-1550745165-9bc0b252726f?...)'
```

**Find images at:**
- Unsplash: https://unsplash.com/
- Pexels: https://pexels.com/

**Or use a local image:**
1. Place image in `public/` folder
2. Use: `backgroundImage: 'url(/your-image.jpg)'`

### Overlay Darkness
Line 22 - Change opacity (0-1):
```jsx
backgroundColor: 'rgba(0,0,0,0.7)'  // 0 = transparent, 1 = solid black
```

### Button Colors
Lines 49-51:
```jsx
style={{
  color: '#20c997',        // Text color
  borderColor: '#20c997'   // Border color
}}
```

---

## Building & Deploying

### Development Mode
```bash
npm run dev
```
Opens at http://localhost:5173/

### Build for Production
```bash
npm run build
```
Creates a `dist/` folder with optimized files.

### Preview Production Build
```bash
npm run preview
```

### Deploying Options:

**1. Netlify**
- Drag and drop the `dist/` folder to Netlify
- Or connect your GitHub repo

**2. Vercel**
- Import your project from GitHub
- Build command: `npm run build`
- Output directory: `dist`

**3. GitHub Pages**
- Use `gh-pages` package
- Or deploy `dist/` folder manually

**4. Traditional Hosting**
- Upload contents of `dist/` folder to your web server

---

## Quick Reference: Common Tasks

| Task | File | Lines |
|------|------|-------|
| Change name | Hero.jsx, About.jsx, Footer.jsx | Multiple |
| Update email | About.jsx, Contact.jsx | Line 28, 67 |
| Change phone | Contact.jsx | Lines 57-58 |
| Add project | Portfolio.jsx | Array at line 6 |
| Edit skills | Skills.jsx | Arrays at lines 28, 34 |
| Change colors | variables.scss | Lines 2-4 |
| Add CV | public/cv.pdf | Replace file |
| Update social links | Contact.jsx | Lines 74-90 |
| Edit testimonials | Testimonials.jsx | Array at line 6 |
| Change page title | index.html | Line 7 |

---

## Need Help?

- **React Icons:** https://react-icons.github.io/react-icons/
- **React Bootstrap:** https://react-bootstrap.github.io/
- **Framer Motion (animations):** https://www.framer.com/motion/
- **Unsplash Images:** https://unsplash.com/

---

**Last Updated:** April 2025
