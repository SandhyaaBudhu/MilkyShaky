Milk Shaky 🍦


Milk Shaky 🍦 is a web application for managing ice cream orders, tracking patron history, and providing management reports.
Built with React (Vite) for the frontend and Node.js + Express + MongoDB for the backend.

FEATURES:
-> Patron
- View personal order history
- [No discount calculations implemented :( ]

-> Manager
- View all orders and order details
- Analytics and visual reports (Orders & Revenue by Day)

-> Admin
- System configuration management
- Lookup management (add/remove/edit items)

-> General
- JWT-based authentication
- Role-based route protection
- Audit logs for critical actions

QUICK DEMO USERS:
Role	    Email	            Password	Notes
Admin	    admin@example.com   test1234	Access to config & lookups management
Manager	    manager@example.com test1234	Access to management reports
Patron	    patron@example.com  test1234	Access to user order history
Patron	    sandhyaabudhu@gmail.com sandhyaa101	Additional test user
Patron	    sandhyaabudhubc@gmail.com sandhyaa101	Additional test user

These are pre-populated in the database for demonstration purposes.

FOLDER STRUCTURE
Milkshake/
├── backend/       # Node.js + Express API
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── seeder.js        # Sample data seeder (optional)
├── frontend/      # React (Vite) frontend
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── .env           # Environment variables
├── package.json
└── README.md

INSTALLATION
-> Backend
cd backend
npm install

-> Frontend
cd frontend
npm install

RUNNING THE APP
-> Start the backend server:
cd backend
npm run dev
Runs on http://localhost:5000

-> Start the frontend:
cd frontend
npm run dev
Runs on http://localhost:5173

Both servers must run simultaneously for the app to function properly.

DATABASE
- MongoDB database is already seeded with sample users and orders.
- seeder.js exists for demonstration and testing purposes but does not need to be run.
- Collections include: users, orders, orderItems, restaurants, auditLogs, systemConfigs

EMAIL SERVICE
- emailService.js is included to handle emails.
- testEmail.js can be used for testing email functionality.
⚠️ Currently, emails may not send correctly due to issues with Maileroo.

ACCESSING THE APP
- Admin: Login at / → access ConfigManager & LookupManager
- Manager: Login at / → access ManagementReports
- Patron: Login at / → access user order pages

NOTES
- Discounts are not implemented. Patron pages display order history only.
- Reports include analytics such as orders and revenue by day.
- Role-based route protection ensures only authorized users can access management pages.
