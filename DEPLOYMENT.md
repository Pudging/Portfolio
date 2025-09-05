# 🚀 Portfolio Deployment Guide

This guide will help you deploy your React portfolio website to various hosting platforms.

## 📋 Prerequisites

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **Git** - [Download here](https://git-scm.com/)
3. **GitHub account** (for GitHub Pages deployment)

## 🛠️ Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

Your portfolio will open at `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

## 🌐 Deployment Options

### Option 1: GitHub Pages (Free & Easy)

#### Step 1: Create GitHub Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `portfolio` or `yourname-portfolio`
3. Make it public

#### Step 2: Update Package.json
Update the `homepage` field in `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/portfolio"
}
```

#### Step 3: Deploy
```bash
# Add your files to git
git init
git add .
git commit -m "Initial commit"

# Add remote repository
git remote add origin https://github.com/yourusername/portfolio.git
git branch -M main
git push -u origin main

# Deploy to GitHub Pages
npm run deploy
```

#### Step 4: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Select **Source**: `gh-pages` branch
4. Your site will be available at `https://yourusername.github.io/portfolio`

### Option 2: Netlify (Free & Professional)

#### Step 1: Build Your Project
```bash
npm run build
```

#### Step 2: Deploy to Netlify
1. Go to [Netlify](https://netlify.com)
2. Sign up/Login with GitHub
3. Click **New site from Git**
4. Choose your portfolio repository
5. Set build command: `npm run build`
6. Set publish directory: `build`
7. Click **Deploy site**

#### Step 3: Custom Domain (Optional)
1. Go to **Site settings** → **Domain management**
2. Click **Add custom domain**
3. Follow the DNS configuration instructions

### Option 3: Vercel (Free & Fast)

#### Step 1: Deploy to Vercel
1. Go to [Vercel](https://vercel.com)
2. Sign up/Login with GitHub
3. Click **New Project**
4. Import your portfolio repository
5. Vercel will auto-detect it's a React app
6. Click **Deploy**

#### Step 2: Automatic Deployments
- Every push to your main branch will trigger a new deployment
- Vercel provides preview URLs for pull requests

### Option 4: Firebase Hosting (Google's Platform)

#### Step 1: Install Firebase CLI
```bash
npm install -g firebase-tools
```

#### Step 2: Initialize Firebase
```bash
firebase login
firebase init hosting
```

#### Step 3: Deploy
```bash
npm run build
firebase deploy
```

## 🔧 Customization Before Deployment

### 1. Update Personal Information
Edit these files to add your information:

#### `src/components/Hero.js`
```javascript
<span className="typing-text">Your Name</span>
<p className="hero-subtitle">Computer Science Major & Software Developer</p>
```

#### `src/components/About.js`
```javascript
<p>Currently pursuing my degree at [Your University]</p>
<h3>Your Name</h3>
```

#### `src/components/Contact.js`
```javascript
<span>your.email@example.com</span>
<span>linkedin.com/in/yourprofile</span>
<span>github.com/yourusername</span>
```

#### `src/components/Footer.js`
```javascript
<p>&copy; 2024 Your Name. All rights reserved.</p>
```

### 2. Update Projects
Edit `src/components/Projects.js` to add your actual projects:

```javascript
const projects = [
  {
    id: 1,
    title: "Your Project Name",
    description: "Description of your project",
    technologies: ["React", "Node.js", "MongoDB"],
    icon: FaCode,
    githubLink: "https://github.com/yourusername/project",
    liveLink: "https://yourproject.com"
  }
  // Add more projects...
];
```

### 3. Update Skills
Edit `src/components/Skills.js` to reflect your actual skills:

```javascript
const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 85 }
      // Add your skills...
    ]
  }
];
```

### 4. Update Statistics
Edit `src/components/About.js` to show your actual stats:

```javascript
<span className="stat-number">15+</span>
<span className="stat-label">Projects</span>
```

## 🎨 Advanced Customization

### 1. Change Colors
Edit `src/index.css`:
```css
:root {
  --primary-color: #your-color;
  --secondary-color: #your-color;
  --accent-color: #your-color;
}
```

### 2. Change Fonts
Update `public/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

Then update `src/index.css`:
```css
body {
  font-family: 'Your Font', sans-serif;
}
```

### 3. Add New Sections
1. Create new component in `src/components/`
2. Add CSS file for the component
3. Import and add to `src/App.js`
4. Add navigation link in `src/components/Navbar.js`

## 📱 Performance Optimization

### 1. Image Optimization
- Use WebP format when possible
- Compress images before adding
- Consider lazy loading for project images

### 2. Code Splitting
The app already uses React's built-in code splitting.

### 3. Bundle Analysis
```bash
npm install --save-dev source-map-explorer
```

Add to `package.json`:
```json
{
  "scripts": {
    "analyze": "source-map-explorer 'build/static/js/*.js'"
  }
}
```

Run analysis:
```bash
npm run build
npm run analyze
```

## 🚨 Troubleshooting

### Common Issues

#### 1. Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### 2. GitHub Pages Not Working
- Ensure repository is public
- Check `homepage` field in `package.json`
- Verify `gh-pages` branch was created

#### 3. Styling Issues
- Check if all CSS files are imported
- Verify CSS variables are defined
- Check browser console for errors

#### 4. Mobile Responsiveness
- Test on various devices
- Use browser dev tools to simulate mobile
- Check CSS media queries

## 🔄 Continuous Deployment

### GitHub Actions (Automated Deployment)
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    - name: Install dependencies
      run: npm install
    - name: Build
      run: npm run build
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./build
```

## 📊 Analytics & Monitoring

### 1. Google Analytics
Add to `public/index.html`:
```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 2. Performance Monitoring
The app includes Web Vitals for performance monitoring.

## 🎯 Next Steps

1. **Deploy your portfolio** using one of the methods above
2. **Customize content** with your information
3. **Add your projects** and update links
4. **Test thoroughly** on different devices
5. **Share your portfolio** with potential employers!

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review React and hosting platform documentation
3. Check browser console for error messages
4. Ensure all dependencies are properly installed

---

**Happy Deploying! 🚀**

Your portfolio will be live and ready to impress potential employers and collaborators!
