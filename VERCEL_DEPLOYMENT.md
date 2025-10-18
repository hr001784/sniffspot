# Vercel Deployment Guide for Sniffspot

This guide will help you deploy your Sniffspot application to Vercel.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub Account**: Your code should be in a GitHub repository
3. **Node.js**: Version 14 or higher

## Deployment Steps

### Method 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy from your project directory**:
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Link to existing project? No
   - What's your project's name? `sniffspot-app`
   - In which directory is your code located? `./`

5. **Your app will be deployed** and you'll get a URL like `https://sniffspot-app.vercel.app`

### Method 2: Deploy via Vercel Dashboard

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Add Vercel deployment configuration"
   git push origin main
   ```

2. **Go to [vercel.com/dashboard](https://vercel.com/dashboard)**

3. **Click "New Project"**

4. **Import your GitHub repository**

5. **Configure the project**:
   - Framework Preset: `Other`
   - Build Command: `npm install`
   - Output Directory: `./`
   - Install Command: `npm install`

6. **Click "Deploy"**

## Important Notes for Vercel Deployment

### File Storage Considerations

⚠️ **Important**: Vercel has a read-only filesystem in production. The current app uses local file storage (`data/users.json` and `data/bookings.json`) which won't persist on Vercel.

**Recommended Solutions**:

1. **Use a Database** (Recommended):
   - MongoDB Atlas (free tier available)
   - PostgreSQL with Supabase
   - Firebase Firestore

2. **Use External Storage**:
   - AWS S3 for file storage
   - Vercel KV for key-value storage

### Environment Variables

Set these in your Vercel dashboard under Settings > Environment Variables:

```
NODE_ENV=production
PORT=3000
```

### Database Migration Example

If you want to use MongoDB Atlas:

1. **Install MongoDB driver**:
   ```bash
   npm install mongodb
   ```

2. **Update your data handling**:
   ```javascript
   const { MongoClient } = require('mongodb');
   const client = new MongoClient(process.env.MONGODB_URI);
   ```

3. **Set environment variable**:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sniffspot
   ```

## Post-Deployment

1. **Test your deployment**:
   - Visit your Vercel URL
   - Test all routes: `/`, `/signin`, `/signup`, `/find-spots`
   - Test user registration and login

2. **Monitor logs**:
   - Go to Vercel Dashboard > Functions tab
   - Check for any errors in the logs

3. **Set up custom domain** (optional):
   - Go to Settings > Domains
   - Add your custom domain

## Troubleshooting

### Common Issues:

1. **Build Failures**:
   - Check that all dependencies are in `package.json`
   - Ensure Node.js version is compatible

2. **Runtime Errors**:
   - Check Vercel function logs
   - Verify environment variables are set

3. **Static Files Not Loading**:
   - Ensure `public` directory is properly configured
   - Check file paths in your HTML/CSS

4. **Database Connection Issues**:
   - Verify database connection strings
   - Check if database allows connections from Vercel IPs

### Getting Help:

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community](https://github.com/vercel/vercel/discussions)
- [Vercel Support](https://vercel.com/support)

## File Structure for Vercel

Your project should have this structure:
```
├── index.js              # Main server file
├── package.json          # Dependencies and scripts
├── vercel.json          # Vercel configuration
├── .vercelignore        # Files to ignore
├── env.example          # Environment variables template
├── views/               # EJS templates
│   ├── dashboard.ejs
│   ├── index.ejs
│   └── ...
├── public/              # Static files
│   └── css/
└── data/                # Local data (won't persist on Vercel)
    ├── users.json
    └── bookings.json
```

## Next Steps After Deployment

1. **Set up a proper database** for production use
2. **Configure email service** for password reset
3. **Set up monitoring** and error tracking
4. **Configure SSL** and security headers
5. **Set up CI/CD** for automatic deployments

Your Sniffspot app is now ready for Vercel deployment! 🚀
