# Deployment Guide

## Quick Deployment Options

### 1. Netlify (Recommended - Easiest)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login
   - Drag and drop the `build` folder
   - Your site will be live instantly!

3. **Custom Domain (Optional):**
   - In Netlify dashboard, go to Site settings
   - Add your custom domain
   - Update DNS records as instructed

### 2. Vercel (GitHub Integration)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial portfolio setup"
   git push origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Import your repository
   - Vercel will auto-deploy on every push

### 3. GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json:**
   ```json
   "homepage": "https://yourusername.github.io/Nagadarshan-Personal-Portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## Environment Variables (Optional)

Create a `.env` file for any API keys:

```env
REACT_APP_EMAIL_SERVICE_ID=your_service_id
REACT_APP_EMAIL_TEMPLATE_ID=your_template_id
REACT_APP_EMAIL_PUBLIC_KEY=your_public_key
```

## Customization Before Deployment

1. **Update Personal Information:**
   - Replace placeholder content with your actual information
   - Update social media links
   - Add your real projects

2. **Update Images:**
   - Replace placeholder project images
   - Add your professional photo
   - Optimize images for web

3. **Update Contact Information:**
   - Add your real email and phone
   - Update social media profiles
   - Configure contact form backend

## Performance Optimization

1. **Image Optimization:**
   - Use WebP format for images
   - Compress images before adding
   - Use appropriate image sizes

2. **Code Splitting:**
   - Already implemented with React.lazy()
   - Consider adding more lazy loading

3. **SEO Optimization:**
   - Update meta tags in public/index.html
   - Add structured data
   - Create sitemap.xml

## Post-Deployment Checklist

- [ ] Test all links and buttons
- [ ] Verify contact form works
- [ ] Check mobile responsiveness
- [ ] Test dark/light mode toggle
- [ ] Verify all animations work
- [ ] Check loading performance
- [ ] Test on different browsers
- [ ] Update social media profiles with new URL

## Troubleshooting

### Build Errors
- Check for console errors
- Ensure all dependencies are installed
- Verify Node.js version compatibility

### Deployment Issues
- Check build folder exists
- Verify all files are included
- Check for any missing assets

### Performance Issues
- Optimize images
- Check bundle size
- Enable gzip compression on server

## Support

If you encounter any issues:
1. Check the console for errors
2. Verify all dependencies are installed
3. Ensure you're using Node.js v14 or higher
4. Check the README.md for detailed instructions
