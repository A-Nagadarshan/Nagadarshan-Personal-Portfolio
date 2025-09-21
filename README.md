# A Nagadarshan - Personal Portfolio

A modern, responsive personal portfolio website built with React and TailwindCSS. This portfolio showcases my skills, experience, and projects as an AI & Full-Stack enthusiast.

## 🚀 Features

- **Modern Design**: Clean, minimal, and visually appealing interface
- **Responsive Layout**: Optimized for mobile, tablet, and desktop devices
- **Dark/Light Mode**: Toggle between dark and light themes
- **Smooth Animations**: Framer Motion animations and transitions
- **Interactive Elements**: Hover effects, typewriter text, and scroll animations
- **Contact Form**: Functional contact form with validation
- **Project Showcase**: Filterable project gallery with categories
- **Skills Visualization**: Interactive skill bars and progress indicators

## 🛠️ Technologies Used

- **Frontend**: React 18, JavaScript (ES6+)
- **Styling**: TailwindCSS, Custom CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Build Tool**: Create React App

## 📋 Sections

1. **Hero Section**: Introduction with animated typewriter effect
2. **About Me**: Personal information and professional summary
3. **Education**: Academic background and current studies
4. **Experience**: Work history and career highlights
5. **Skills**: Technical skills with progress indicators
6. **Projects**: Portfolio showcase with filtering
7. **Contact**: Contact form and social media links
8. **Footer**: Additional links and information

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Nagadarshan-Personal-Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

- `src/components/Hero.js` - Name, tagline, and social links
- `src/components/About.js` - Bio, interests, and stats
- `src/components/Education.js` - Educational background
- `src/components/Experience.js` - Work experience
- `src/components/Contact.js` - Contact information

### Styling

- Modify `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Component-specific styles are in individual component files

### Projects

Add your projects in `src/components/Projects.js`:

```javascript
const projects = [
  {
    title: "Your Project Title",
    description: "Project description",
    image: "project-image-url",
    technologies: ["React", "Node.js", "MongoDB"],
    category: "Full-Stack",
    github: "https://github.com/your-username/project",
    demo: "https://your-project-demo.com",
    features: ["Feature 1", "Feature 2", "Feature 3"],
    icon: FaCode,
    color: "from-blue-500 to-cyan-500"
  }
];
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌙 Dark Mode

The portfolio includes a dark/light mode toggle that:
- Persists user preference in localStorage
- Respects system preference on first visit
- Smoothly transitions between themes

## 🎭 Animations

- **Framer Motion**: Smooth page transitions and scroll animations
- **Intersection Observer**: Elements animate when they come into view
- **Hover Effects**: Interactive elements with scale and color transitions
- **Typewriter Effect**: Animated text in the hero section

## 📧 Contact Form

The contact form includes:
- Form validation
- Loading states
- Success/error feedback
- Responsive design

## 🚀 Deployment

### Netlify (Recommended)

1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Configure custom domain if needed

### Vercel

1. Connect your GitHub repository to Vercel
2. Vercel will automatically deploy on every push

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
3. Deploy: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📞 Contact

A Nagadarshan - [anagadarshan21@gmail.com](mailto:anagadarshan21@gmail.com)

Project Link: [https://github.com/nagadarshan/portfolio](https://github.com/nagadarshan/portfolio)

---

⭐ Star this repository if you found it helpful!
