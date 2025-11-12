# Admin Dashboard Documentation

## Overview
A beautiful and secure admin dashboard for Tradition Ayurvedik with JWT authentication, built with Next.js 16, TypeScript, Tailwind CSS, and Shadcn UI.

## Features

### 🔐 Authentication
- Secure JWT-based authentication
- HTTP-only cookies for token storage
- Session verification on protected routes
- Automatic redirect for unauthorized access

### 👤 Admin Details
- **Admin Name**: Moin
- **Username**: admin (from .env.local)
- **Password**: adminpassword (from .env.local)

### 📊 Dashboard Features
1. **Main Dashboard**
   - Real-time statistics overview
   - Contact enquiries count
   - Newsletter subscribers count
   - Quick action links
   - System information panel

2. **Contact Enquiry Management**
   - View all contact form submissions
   - Filter by status (new, read, resolved)
   - Update enquiry status
   - View full message details
   - Real-time updates

3. **Newsletter Enquiry Management**
   - View all newsletter subscriptions
   - Filter by status (subscribed, unsubscribed)
   - Manage subscriber status
   - Subscription statistics
   - Export capability (future enhancement)

### 🎨 Design Theme
- **Color Scheme**: Black and Grey
- **Primary Background**: Gray-900 (#111827)
- **Secondary Background**: Gray-800 (#1F2937)
- **Borders**: Gray-700 (#374151)
- **Text**: Gray-100 (#F3F4F6) / Gray-400 (#9CA3AF)
- **Accents**: Blue, Green, Red for status indicators

### 🔧 Technical Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.x
- **UI Components**: Shadcn UI
- **Icons**: React Icons
- **Authentication**: JWT (jsonwebtoken)
- **Database**: MongoDB (Mongoose)
- **Security**: bcryptjs for password hashing

## Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB installed and running
- npm or yarn package manager

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Configure Environment Variables**
Edit `.env.local`:
```env
MONGO_URI=mongodb://localhost:27017/tradition-ayurvedik
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=3000
NODE_ENV=development
ADMIN_USERNAME=admin
ADMIN_PASSWORD=adminpassword
```

3. **Start MongoDB**
```bash
# Make sure MongoDB is running on localhost:27017
mongod
```

4. **Run Development Server**
```bash
npm run dev
```

5. **Access Admin Panel**
- Navigate to: `http://localhost:3000/admin`
- Login with credentials from `.env.local`

## Routes

### Public Routes
- `/admin` - Admin login page

### Protected Routes (Requires Authentication)
- `/admin/dashboard` - Main dashboard overview
- `/admin/dashboard/contact-enquiry` - Contact enquiry management
- `/admin/dashboard/newsletter-enquiry` - Newsletter subscriber management

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/verify` - Verify JWT token

### Admin Operations
- `GET /api/admin/contact-enquiries` - Fetch all contact enquiries
- `POST /api/admin/contact-enquiries` - Create new contact enquiry
- `PATCH /api/admin/contact-enquiries` - Update enquiry status

- `GET /api/admin/newsletter-enquiries` - Fetch all newsletter subscriptions
- `POST /api/admin/newsletter-enquiries` - Create new subscription
- `PATCH /api/admin/newsletter-enquiries` - Update subscription status

- `GET /api/admin/status` - Get server and database connection status

## Dashboard Header Features

### Real-time Information
1. **Date & Time**
   - Live clock updating every second
   - Full date display with day of week

2. **Admin Information**
   - Name: Moin
   - Role: Administrator
   - User icon with details

3. **System Status**
   - **Server Status**: Online/Offline indicator
   - **Database Status**: Connected/Disconnected indicator
   - Real-time monitoring (updates every 30 seconds)

4. **Logout**
   - Secure logout functionality
   - Clears authentication cookie
   - Redirects to login page

## Dashboard Sidebar

### Navigation Menu
- Dashboard (Main overview)
- Contact Enquiry (Message management)
- Newsletter Enquiry (Subscriber management)

### Features
- Active route highlighting
- Icon-based navigation
- Sticky positioning
- Version information display

## Security Features

1. **JWT Authentication**
   - Tokens expire after 24 hours
   - Stored in HTTP-only cookies
   - Secure flag in production

2. **Route Protection**
   - Automatic authentication check
   - Redirect to login if unauthorized
   - Token verification on each request

3. **API Security**
   - Token verification middleware
   - Protected admin endpoints
   - Error handling

## Demo Data

### Contact Enquiry Schema
```typescript
{
  name: string,
  email: string,
  phone: string,
  message: string,
  status: 'new' | 'read' | 'resolved',
  createdAt: Date
}
```

### Newsletter Enquiry Schema
```typescript
{
  email: string,
  status: 'subscribed' | 'unsubscribed',
  createdAt: Date
}
```

## Customization

### Change Admin Credentials
Edit `.env.local`:
```env
ADMIN_USERNAME=yournewusername
ADMIN_PASSWORD=yournewpassword
```

### Change Admin Name in Header
Edit `src/app/admin/Components/DashboardHeader.tsx`:
```typescript
<p className="text-sm font-semibold text-gray-200">Your Name</p>
```

Also update `src/app/api/auth/login/route.ts`:
```typescript
name: 'Your Name'
```

### Modify Color Theme
The theme uses Tailwind CSS. Key colors:
- Background: `bg-gray-900`, `bg-gray-800`
- Text: `text-gray-100`, `text-gray-400`
- Borders: `border-gray-800`, `border-gray-700`

## Production Deployment

### Important Steps

1. **Change JWT Secret**
```env
JWT_SECRET=use-a-very-strong-random-secret-here
```

2. **Update MongoDB URI**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
```

3. **Set Production Environment**
```env
NODE_ENV=production
```

4. **Build for Production**
```bash
npm run build
npm start
```

## Troubleshooting

### Database Connection Issues
- Ensure MongoDB is running
- Check MONGO_URI in .env.local
- Verify network connectivity

### Authentication Issues
- Clear browser cookies
- Check JWT_SECRET is set
- Verify credentials in .env.local

### Page Not Loading
- Check development server is running
- Verify Node.js version (18+)
- Clear .next cache: `rm -rf .next`

## Future Enhancements

- [ ] Email notifications for new enquiries
- [ ] Export data to CSV/Excel
- [ ] Advanced filtering and search
- [ ] Analytics and charts
- [ ] Bulk operations
- [ ] User management
- [ ] Activity logs
- [ ] Dark/Light theme toggle
- [ ] Mobile responsive improvements

## Support

For issues or questions:
- Check the documentation above
- Review API responses in browser console
- Verify environment variables
- Check MongoDB connection

---

**Built with ❤️ for Tradition Ayurvedik by Moin**
