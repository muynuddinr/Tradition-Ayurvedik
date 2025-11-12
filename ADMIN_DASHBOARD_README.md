# 🔐 Admin Dashboard - Tradition Ayurvedik

## Overview
A secure and beautiful admin dashboard built with Next.js 16, featuring JWT authentication, MongoDB integration, and a sleek black & grey theme.

## ✨ Features

### 🔒 **Authentication System**
- Secure JWT-based authentication
- HTTP-only cookies for token storage
- Protected routes with automatic redirect
- Session verification on page load

### 📊 **Dashboard Pages**
1. **Overview Dashboard** (`/admin/dashboard`)
   - Real-time statistics
   - Quick action cards
   - System information display

2. **Contact Enquiry Management** (`/admin/dashboard/contact-enquiry`)
   - View all contact form submissions
   - Mark enquiries as: New, Read, or Resolved
   - Detailed enquiry viewer
   - Status filtering

3. **Newsletter Enquiry Management** (`/admin/dashboard/newsletter-enquiry`)
   - Manage newsletter subscribers
   - Subscribe/Unsubscribe functionality
   - Export to CSV feature
   - Subscription statistics

### 🎨 **UI Features**
- **Black & Grey Theme** - Professional and modern design
- **Responsive Layout** - Works on all devices
- **Real-time Updates** - Live date/time display
- **Status Indicators** - Server and database connection status
- **Admin Profile** - Shows admin details (Moin)
- **Beautiful Components** - Using shadcn/ui

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Update `.env.local` with your settings:
```bash
MONGO_URI=mongodb://localhost:27017/tradition-ayurvedik
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=3000
NODE_ENV=development
ADMIN_USERNAME=admin
ADMIN_PASSWORD=adminpassword
```

### 3. Set Up MongoDB
Make sure MongoDB is running locally or update `MONGO_URI` with your MongoDB Atlas connection string.

### 4. Run Development Server
```bash
npm run dev
```

### 5. Access Admin Panel
Navigate to: `http://localhost:3000/admin`

**Default Credentials:**
- Username: `admin`
- Password: `adminpassword`

## 📁 Project Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── page.tsx                    # Login page
│   │   ├── Components/
│   │   │   ├── DashboardHeader.tsx     # Header with time, status, admin info
│   │   │   └── DashboardSidebar.tsx    # Navigation sidebar
│   │   └── dashboard/
│   │       ├── layout.tsx              # Dashboard layout with auth
│   │       ├── page.tsx                # Main dashboard
│   │       ├── contact-enquiry/
│   │       │   └── page.tsx            # Contact enquiries page
│   │       └── newsletter-enquiry/
│   │           └── page.tsx            # Newsletter page
│   └── api/
│       ├── auth/
│       │   ├── login/route.ts          # Login endpoint
│       │   ├── logout/route.ts         # Logout endpoint
│       │   └── verify/route.ts         # Session verification
│       └── admin/
│           ├── contact-enquiries/route.ts
│           ├── newsletter-enquiries/route.ts
│           └── status/route.ts         # Server/DB status
├── lib/
│   ├── mongodb.ts                      # Database connection
│   └── utils.ts                        # Utility functions
└── models/
    ├── ContactEnquiry.ts               # Contact schema
    └── NewsletterEnquiry.ts            # Newsletter schema
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/verify` - Verify JWT token

### Admin Operations (Protected)
- `GET /api/admin/contact-enquiries` - Get all contact enquiries
- `POST /api/admin/contact-enquiries` - Create new enquiry
- `PATCH /api/admin/contact-enquiries` - Update enquiry status

- `GET /api/admin/newsletter-enquiries` - Get all newsletter subscribers
- `POST /api/admin/newsletter-enquiries` - Add new subscriber
- `PATCH /api/admin/newsletter-enquiries` - Update subscription status

- `GET /api/admin/status` - Get server and database connection status

## 🎯 Dashboard Features

### Header Components
- **Live Clock** - Real-time date and time display
- **Admin Info** - Shows "Moin" as the administrator
- **Server Status** - Shows if server is online/offline
- **Database Status** - Shows if MongoDB is connected/disconnected
- **Logout Button** - Secure logout functionality

### Sidebar Navigation
- Dashboard Overview
- Contact Enquiry Management
- Newsletter Enquiry Management
- Version information

### Contact Enquiry Management
- View all contact form submissions
- Three status states: New, Read, Resolved
- Detailed view of each enquiry
- Filter by status
- Update status with one click

### Newsletter Management
- View all newsletter subscribers
- Subscribe/Unsubscribe functionality
- Status filtering (All, Active, Inactive)
- Statistics cards showing:
  - Total subscribers
  - Active subscriptions
  - Unsubscribed count
- Export subscriber list to CSV

## 🔐 Security Features

1. **JWT Authentication**
   - Tokens stored in HTTP-only cookies
   - 24-hour token expiration
   - Automatic session validation

2. **Protected Routes**
   - Dashboard pages require valid JWT
   - Automatic redirect to login if unauthorized
   - API endpoints verify token before processing

3. **Environment Variables**
   - Sensitive data stored in `.env.local`
   - JWT secret for token signing
   - Admin credentials configurable

## 🎨 Theme & Styling

The dashboard uses a **black and grey** color scheme:
- Background: Black (#000000)
- Cards: Dark Grey (#111827)
- Borders: Grey (#1F2937)
- Text: Light Grey (#F3F4F6)
- Accents: Various colors for status indicators

Built with:
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful, accessible components
- **React Icons** - Comprehensive icon library

## 📦 Dependencies

```json
{
  "dependencies": {
    "next": "16.0.1",
    "react": "19.2.0",
    "react-dom": "19.2.0",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "mongoose": "^8.0.0",
    "react-icons": "^5.0.0"
  }
}
```

## 🚀 Production Deployment

1. **Update Environment Variables**
   - Change `JWT_SECRET` to a strong, random string
   - Update `ADMIN_PASSWORD` to a secure password
   - Set `NODE_ENV=production`
   - Use MongoDB Atlas or production database

2. **Build the Application**
   ```bash
   npm run build
   ```

3. **Start Production Server**
   ```bash
   npm start
   ```

## 📝 Admin Credentials

**Default Login:**
- Username: `admin`
- Password: `adminpassword`

⚠️ **Important:** Change these credentials in production!

## 🛠️ Customization

### Change Admin Name
Update in `src/app/api/auth/login/route.ts`:
```typescript
name: 'YourName'
```

And in `src/app/admin/Components/DashboardHeader.tsx`:
```typescript
<p className="text-sm font-semibold text-gray-200">YourName</p>
```

### Add More Dashboard Pages
1. Create new page in `src/app/admin/dashboard/your-page/page.tsx`
2. Add route to sidebar in `src/app/admin/Components/DashboardSidebar.tsx`
3. Create corresponding API endpoint if needed

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure MongoDB is running
- Check `MONGO_URI` in `.env.local`
- Verify network connectivity

### Authentication Errors
- Clear browser cookies
- Verify `JWT_SECRET` is set
- Check admin credentials

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Clear `.next` folder and rebuild

## 👤 Admin Information

**Admin Name:** Moin  
**Role:** Administrator  
**Access Level:** Full System Access

## 📄 License

This admin dashboard is part of the Tradition Ayurvedik project.

---

**Built with ❤️ for Tradition Ayurvedik by Moin**
