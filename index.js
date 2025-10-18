const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// User data storage file
const USERS_FILE = path.join(__dirname, 'data', 'users.json');
const BOOKINGS_FILE = path.join(__dirname, 'data', 'bookings.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Load users from file
let users = [];
try {
  if (fs.existsSync(USERS_FILE)) {
    const usersData = fs.readFileSync(USERS_FILE, 'utf8');
    users = JSON.parse(usersData);
    console.log(`📁 Loaded ${users.length} users from storage`);
  }
} catch (error) {
  console.error('❌ Error loading users:', error);
  users = [];
}

// Load bookings from file
let bookings = [];
try {
  if (fs.existsSync(BOOKINGS_FILE)) {
    const bookingsData = fs.readFileSync(BOOKINGS_FILE, 'utf8');
    bookings = JSON.parse(bookingsData);
    console.log(`📁 Loaded ${bookings.length} bookings from storage`);
  }
} catch (error) {
  console.error('❌ Error loading bookings:', error);
  bookings = [];
}

// Function to save users to file
function saveUsers() {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    console.log(`💾 Saved ${users.length} users to storage`);
  } catch (error) {
    console.error('❌ Error saving users:', error);
  }
}

// Function to save bookings to file
function saveBookings() {
  try {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
    console.log(`💾 Saved ${bookings.length} bookings to storage`);
  } catch (error) {
  console.error('❌ Error saving bookings:', error);
  }
}

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for parsing form data - MUST come before routes
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Test route to verify server is working
app.get('/test', (req, res) => {
  res.send('Server is working! 🐕');
});

// Home route
app.get('/', (req, res) => {
  console.log('Home page requested');
  res.render('index');
});

// How it Works route
app.get('/how-it-works', (req, res) => {
  console.log('How it works page requested');
  res.render('how-it-works');
});

// Find Spots route
app.get('/find-spots', (req, res) => {
  console.log('Find spots page requested');
  res.render('find-spots');
});

// Booking page route
app.get('/booking/:spotId', (req, res) => {
  console.log('Booking page requested for spot:', req.params.spotId);
  const spotId = req.params.spotId;
  
  // Sample spot data (in a real app, this would come from a database)
  const spots = {
    'riverside': {
      name: 'Riverside Dog Park',
      price: 15,
      location: 'Downtown',
      features: ['Fenced', 'Water', 'Shade'],
      rating: 4.9,
      reviews: 127,
      image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=400&q=80'
    },
    'meadow': {
      name: 'Meadow View Farm',
      price: 25,
      location: 'Countryside',
      features: ['Fenced', 'Agility', 'Shade'],
      rating: 4.7,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=400&q=80'
    },
    'pine': {
      name: 'Pine Forest Retreat',
      price: 20,
      location: 'Forest Area',
      features: ['Fenced', 'Water', 'Shade'],
      rating: 4.8,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=400&q=80'
    },
    'urban': {
      name: 'Urban Oasis',
      price: 18,
      location: 'City Center',
      features: ['Fenced', 'Agility', 'Water'],
      rating: 4.6,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=400&q=80'
    },
    'hilltop': {
      name: 'Hilltop Haven',
      price: 30,
      location: 'Hills District',
      features: ['Fenced', 'Shade', 'Views'],
      rating: 4.9,
      reviews: 78,
      image: 'https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?auto=format&fit=crop&w=400&q=80'
    },
    'lakeside': {
      name: 'Lakeside Lodge',
      price: 22,
      location: 'Lake District',
      features: ['Fenced', 'Water', 'Shade'],
      rating: 4.5,
      reviews: 92,
      image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=400&q=80'
    }
  };
  
  const spot = spots[spotId] || spots['riverside'];
  res.render('booking', { spot });
});

// Dashboard route
app.get('/dashboard', (req, res) => {
  const userId = req.query.user;
  const userName = req.query.name;
  
  if (!userId || !userName) {
    return res.redirect('/signin');
  }
  
  // Find user in the array
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.redirect('/signin');
  }
  
  console.log('Dashboard accessed for user:', user.email);
  
  // Get user's bookings from the bookings array
  const userBookings = bookings.filter(booking => 
    booking.userId === user.id || 
    booking.userEmail === user.email
  );
  
  res.render('dashboard', { 
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      userType: user.userType,
      createdAt: user.createdAt,
      bookings: userBookings
    }
  });
});

// View all users (for debugging)
app.get('/users', (req, res) => {
  console.log('Users list requested. Total users:', users.length);
  res.json({
    totalUsers: users.length,
    users: users.map(user => ({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      userType: user.userType,
      createdAt: user.createdAt,
      bookingsCount: user.bookings.length
    }))
  });
});

// Process payment route
app.post('/process-payment', (req, res) => {
  console.log('Payment processing:', req.body);
  
  const { paymentMethod, amount, spotName, hours, date, startTime, endTime, dogCount, specialRequests, userId, userEmail } = req.body;
  
  // Simulate payment processing
  setTimeout(() => {
    const success = Math.random() > 0.1; // 90% success rate
    
    if (success) {
      // Create booking object
      const booking = {
        id: 'BK_' + Date.now().toString(),
        userId: userId || null,
        userEmail: userEmail || null,
        spotName,
        date,
        startTime,
        endTime,
        dogCount,
        specialRequests,
        amount,
        hours,
        paymentMethod,
        transactionId: 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        createdAt: new Date().toISOString()
      };
      
      // Add booking to the bookings array
      bookings.push(booking);
      
      // Save bookings to file
      saveBookings();
      
      // In a real app, you would associate this booking with the logged-in user
      // For now, we'll just log the booking
      console.log('New booking created:', booking);
      
      res.json({
        success: true,
        message: `Payment successful! You've booked ${spotName} for ${hours} hour(s).`,
        transactionId: booking.transactionId,
        amount: amount,
        spotName: spotName
      });
    } else {
      res.json({
        success: false,
        message: 'Payment failed. Please try again or use a different payment method.'
      });
    }
  }, 2000); // Simulate 2-second processing time
});

// Sign In route
app.get('/signin', (req, res) => {
  console.log('Sign in page requested');
  res.render('signin', { error: null, success: null });
});

app.post('/signin', (req, res) => {
  console.log('Sign in form submitted:', req.body);
  
  const { email, password } = req.body;
  
  // Simple validation
  if (!email || !password) {
    console.log('Validation failed: missing email or password');
    return res.render('signin', { 
      error: 'Please fill in all fields', 
      success: null 
    });
  }
  
  // Find user in the array
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    console.log('Authentication successful for user:', user.email);
    // Store user session (in a real app, you'd use sessions/cookies)
    res.redirect(`/?success=signin&user=${user.id}&name=${encodeURIComponent(user.firstName)}`);
  } else {
    console.log('Authentication failed for email:', email);
    console.log('Available users:', users.map(u => ({ email: u.email, firstName: u.firstName })));
    res.render('signin', { 
      error: 'Invalid email or password', 
      success: null 
    });
  }
});

// Sign Up route
app.get('/signup', (req, res) => {
  console.log('Sign up page requested');
  res.render('signup', { error: null, success: null });
});

app.post('/signup', (req, res) => {
  console.log('Sign up form submitted:', req.body);
  
  const { firstName, lastName, email, phone, userType, password, confirmPassword } = req.body;
  
  // Simple validation
  if (!firstName || !lastName || !email || !phone || !userType || !password || !confirmPassword) {
    console.log('Validation failed: missing required fields');
    return res.render('signup', { 
      error: 'Please fill in all fields', 
      success: null 
    });
  }
  
  if (password !== confirmPassword) {
    console.log('Validation failed: passwords do not match');
    return res.render('signup', { 
      error: 'Passwords do not match', 
      success: null 
    });
  }
  
  if (password.length < 6) {
    console.log('Validation failed: password too short');
    return res.render('signup', { 
      error: 'Password must be at least 6 characters long', 
      success: null 
    });
  }
  
  // Check if user already exists
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    console.log('Registration failed: email already exists');
    return res.render('signup', { 
      error: 'An account with this email already exists', 
      success: null 
    });
  }
  
  // Create new user object
  const newUser = {
    id: Date.now().toString(), // Simple ID generation
    firstName,
    lastName,
    email,
    phone,
    userType,
    password, // In a real app, this would be hashed
    createdAt: new Date().toISOString(),
    bookings: [] // Array to store user's bookings
  };
  
  // Add user to the array
  users.push(newUser);
  
  // Save users to file
  saveUsers();
  
  console.log('Registration successful. Users in system:', users.length);
  console.log('New user:', { 
    id: newUser.id, 
    firstName: newUser.firstName, 
    lastName: newUser.lastName, 
    email: newUser.email, 
    userType: newUser.userType 
  });
  
  res.render('signup', { 
    error: null, 
    success: 'Account created successfully! You can now sign in.' 
  });
});

// Forgot Password route
app.get('/forgot-password', (req, res) => {
  console.log('Forgot password page requested');
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Forgot Password - Sniffspot</title>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/purecss@3.0.0/build/pure-min.css">
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0;
          padding: 2rem;
        }
        .forgot-card {
          background: white;
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          max-width: 400px;
          text-align: center;
        }
        .btn-primary {
          background: #28a745;
          color: white;
          padding: 1rem 2rem;
          border: none;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          margin-top: 1rem;
        }
        .btn-primary:hover {
          background: #218838;
        }
      </style>
    </head>
    <body>
      <div class="forgot-card">
        <h1 style="color: #28a745;">🔐 Forgot Password</h1>
        <p>Enter your email address and we'll send you a link to reset your password.</p>
        <form action="/forgot-password" method="POST">
          <input type="email" name="email" placeholder="Enter your email" 
                 style="width: 100%; padding: 1rem; border: 2px solid #e9ecef; border-radius: 10px; margin-bottom: 1rem; box-sizing: border-box;" required>
          <button type="submit" class="btn-primary">Send Reset Link</button>
        </form>
        <p style="margin-top: 2rem;">
          <a href="/signin" style="color: #28a745; text-decoration: none;">← Back to Sign In</a>
        </p>
      </div>
    </body>
    </html>
  `);
});

app.post('/forgot-password', (req, res) => {
  console.log('Forgot password form submitted:', req.body);
  const { email } = req.body;
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Reset Link Sent - Sniffspot</title>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/purecss@3.0.0/build/pure-min.css">
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0;
          padding: 2rem;
        }
        .success-card {
          background: white;
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          max-width: 400px;
          text-align: center;
        }
        .btn-primary {
          background: #28a745;
          color: white;
          padding: 1rem 2rem;
          border: none;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          margin-top: 1rem;
        }
        .btn-primary:hover {
          background: #218838;
        }
      </style>
    </head>
    <body>
      <div class="success-card">
        <h1 style="color: #28a745;">✅ Reset Link Sent</h1>
        <p>If an account with the email <strong>${email}</strong> exists, we've sent a password reset link.</p>
        <p>Please check your email and follow the instructions to reset your password.</p>
        <a href="/signin" class="btn-primary">Back to Sign In</a>
      </div>
    </body>
    </html>
  `);
});

// 404 handler for any routes that don't exist
app.use((req, res) => {
  console.log('404 - Route not found:', req.originalUrl);
  res.status(404).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Page Not Found - Sniffspot</title>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/purecss@3.0.0/build/pure-min.css">
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0;
          padding: 2rem;
        }
        .error-card {
          background: white;
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          max-width: 400px;
          text-align: center;
        }
        .btn-primary {
          background: #28a745;
          color: white;
          padding: 1rem 2rem;
          border: none;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          margin-top: 1rem;
        }
        .btn-primary:hover {
          background: #218838;
        }
      </style>
    </head>
    <body>
      <div class="error-card">
        <h1 style="color: #dc3545;">404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <p>Requested URL: <strong>${req.originalUrl}</strong></p>
        <a href="/" class="btn-primary">Go Home</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('✅ Form handling middleware is configured');
  console.log('📝 Available routes:');
  console.log('   - GET  / (Home page)');
  console.log('   - GET  /test (Test route)');
  console.log('   - GET  /signin (Sign in page)');
  console.log('   - POST /signin (Sign in form)');
  console.log('   - GET  /signup (Sign up page)');
  console.log('   - POST /signup (Sign up form)');
  console.log('   - GET  /how-it-works (How it works page)');
  console.log('   - GET  /forgot-password (Forgot password page)');
}); 