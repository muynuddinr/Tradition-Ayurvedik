# 🚀 Quick Start Guide - Admin Dashboard

## ✅ What's Been Created

### 1. **Admin Login Page** (`/admin`)
- Beautiful black & grey themed login interface
- Secure JWT authentication
- Username: `admin`
- Password: `adminpassword`

### 2. **Dashboard Layout** (`/admin/dashboard`)
- **Header with:**
  - Live date & time display
  - Admin info (Moin - Administrator)
  - Server status indicator
  - Database connection status
  - Logout button

- **Sidebar with:**
  - Dashboard Overview
  - Contact Enquiry
  - Newsletter Enquiry
  - Version info

### 3. **Dashboard Pages**

#### **Main Dashboard** (`/admin/dashboard`)
- Statistics cards showing:
  - Total Contact Enquiries
  - Newsletter Subscribers
  - Total Users
  - Growth Rate
- Quick action cards
- System information

#### **Contact Enquiry Page** (`/admin/dashboard/contact-enquiry`)
- View all contact form submissions
- Split view: List + Details panel
- Update status: New → Read → Resolved
- Filter by status
- Beautiful card-based UI

#### **Newsletter Enquiry Page** (`/admin/dashboard/newsletter-enquiry`)
- View all newsletter subscribers
- Statistics cards (Total, Active, Unsubscribed)
- Filter by subscription status
- Subscribe/Unsubscribe functionality
- Export to CSV feature

### 4. **API Routes Created**

#### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/verify` - Verify session

#### Admin APIs (JWT Protected)
- `GET /api/admin/contact-enquiries` - Get all contact enquiries
- `POST /api/admin/contact-enquiries` - Create new enquiry
- `PATCH /api/admin/contact-enquiries` - Update enquiry status

- `GET /api/admin/newsletter-enquiries` - Get all subscribers
- `POST /api/admin/newsletter-enquiries` - Add subscriber
- `PATCH /api/admin/newsletter-enquiries` - Update subscription

- `GET /api/admin/status` - Server & DB status

### 5. **Database Models**
- ContactEnquiry (name, email, phone, message, status)
- NewsletterEnquiry (email, status, createdAt)

### 6. **Security Features**
- JWT token authentication
- HTTP-only cookies
- Protected routes with auto-redirect
- Session verification
- 24-hour token expiration

---

## 🎯 How to Access

### **Step 1: Start the Server**
The server is already running at:
- **Local:** http://localhost:3000
- **Network:** http://172.28.208.1:3000

### **Step 2: Access Admin Login**
Navigate to: **http://localhost:3000/admin**

### **Step 3: Login**
Use these credentials:
- **Username:** `admin`
- **Password:** `adminpassword`

### **Step 4: Explore Dashboard**
After login, you'll be redirected to the dashboard where you can:
- View overview statistics
- Manage contact enquiries
- Manage newsletter subscribers

---

## 🎨 Theme Details

**Color Scheme:** Black & Grey
- Background: Pure Black (#000000)
- Cards: Dark Grey (#111827 / gray-900)
- Borders: Grey (#1F2937 / gray-800)
- Text: Light Grey (#F3F4F6 / gray-100)

**Status Colors:**
- New: Blue
- Read: Yellow
- Resolved: Green
- Subscribed: Green
- Unsubscribed: Red

---

## 📦 Installed Packages

```json
{
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^2.4.3",
  "mongoose": "^8.0.0",
  "react-icons": "^5.0.0",
  "@types/jsonwebtoken": "^9.0.0",
  "@types/bcryptjs": "^2.4.6"
}
```

Plus shadcn/ui components:
- Button
- Input
- Card
- Label

---

## 🔒 Security Configuration

### Environment Variables (`.env.local`)
```bash
MONGO_URI=mongodb://localhost:27017/tradition-ayurvedik
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=3000
NODE_ENV=development
ADMIN_USERNAME=admin
ADMIN_PASSWORD=adminpassword
```

⚠️ **Important for Production:**
1. Change JWT_SECRET to a strong random string
2. Change ADMIN_PASSWORD to a secure password
3. Use MongoDB Atlas or secure database
4. Set NODE_ENV=production

---

## 📱 Features Summary

### ✅ Implemented Features

1. **Authentication System**
   - ✓ JWT-based login
   - ✓ Secure cookie storage
   - ✓ Auto session verification
   - ✓ Protected routes

2. **Dashboard Header**
   - ✓ Live date & time
   - ✓ Admin name (Moin)
   - ✓ Server status
   - ✓ Database status
   - ✓ Logout functionality

3. **Dashboard Sidebar**
   - ✓ Dashboard overview
   - ✓ Contact enquiry link
   - ✓ Newsletter enquiry link
   - ✓ Active route highlighting

4. **Contact Enquiry Management**
   - ✓ View all enquiries
   - ✓ Detailed view panel
   - ✓ Status management (New/Read/Resolved)
   - ✓ Beautiful UI with icons

5. **Newsletter Management**
   - ✓ View all subscribers
   - ✓ Subscribe/Unsubscribe
   - ✓ Statistics display
   - ✓ Export to CSV
   - ✓ Filter by status

6. **Database Integration**
   - ✓ MongoDB connection
   - ✓ Contact enquiry schema
   - ✓ Newsletter enquiry schema
   - ✓ Connection status monitoring

7. **UI/UX**
   - ✓ Black & grey theme
   - ✓ Responsive design
   - ✓ Beautiful shadcn components
   - ✓ React icons
   - ✓ Loading states
   - ✓ Error handling

---

## 🧪 Testing the System

### 1. Test Admin Login
- Go to http://localhost:3000/admin
- Enter username: `admin`
- Enter password: `adminpassword`
- Click "Sign In"

### 2. Test Dashboard
- Should redirect to `/admin/dashboard`
- Check if header shows:
  - Current date & time
  - "Moin" as admin
  - Server: Online
  - Database: Connected/Disconnected

### 3. Test Contact Enquiries
- Click "Contact Enquiry" in sidebar
- Should show empty state (no enquiries yet)
- Database needs to be connected to store data

### 4. Test Newsletter
- Click "Newsletter Enquiry" in sidebar
- Should show statistics cards
- Should show empty state if no subscribers

### 5. Test Logout
- Click "Logout" button in header
- Should redirect to `/admin` login page

---

## 🗄️ Database Setup (Optional)

If you want to test with actual data:

### 1. Install MongoDB
Download from: https://www.mongodb.com/try/download/community

### 2. Start MongoDB
```bash
mongod
```

### 3. The app will auto-create:
- Database: `tradition-ayurvedik`
- Collections: `contactenquiries`, `newsletterenquiries`

### 4. Add Demo Data (Optional)
You can add test data through the API or directly in MongoDB.

---

## 📞 Admin Contact

**Admin Name:** Moin  
**Role:** Administrator  
**Email:** admin@traditionayurvedik.com (configure as needed)

---

## ✨ Demo Features

### Real-Time Updates
- Clock updates every second
- Status checks every 30 seconds
- Auto-refresh on status change

### Status Indicators
- 🟢 Green: Connected/Online/Active
- 🔴 Red: Disconnected/Offline/Inactive
- 🟡 Yellow: Read/In Progress

### Smooth Animations
- Hover effects on cards
- Smooth transitions
- Loading spinners
- Beautiful gradients

---

## 🎉 You're All Set!

Your admin dashboard is fully functional and ready to use!

**Access it now:** http://localhost:3000/admin

**Username:** admin  
**Password:** adminpassword

Enjoy managing your Tradition Ayurvedik platform! 🚀
