Creators.app – Frontend Assignment

A web app where creators can sign up and manage paid 1:1 calls with fans and brands. Built from a Figma design.

Note: This is a frontend-only project. There is no backend, so data is not saved. Refreshing the page starts the app again.

Features
Onboarding: landing page, email and phone sign-in, OTP, create and forgot password
Profile: photo upload with crop, name and username
Website preview: choose a colour and font
Bookings: call requests (accept, decline, undo), upcoming calls and call alerts
Availability: weekly hours, copy hours, unavailable days and save
Tech Stack
Technology	Used for
React 18	Screens and components
JavaScript (JSX)	App logic
CSS	Styling
Vite	Running and building the project
Google Fonts (Inter)	Typography
Getting Started

You need Node.js 18 or newer.

bash
npm install
npm run dev

To create a production build:

bash
npm run build
Project Structure
├── index.html          # Main page
├── package.json        # Project settings and libraries
├── vite.config.js      # Vite settings
└── src
    ├── main.jsx        # Starts the app
    ├── Auth.jsx        # Login, sign up, profile, website preview
    ├── Bookings.jsx    # Bookings and availability
    └── s.css           # Colours, spacing and layout
Demo Login

No real account is needed.

User	What to enter
Existing user	aanya@example.com and any password except wrongpass
New user	Any other email and a password like Test@1234
Phone	Any 10-digit number and any 6-digit code except 000000

After login, add a photo, name and username, then click Continue.

Shortcut: add #bookings to the end of the URL and reload to open bookings directly.

Testing Error States
Try this	What you see
Wrong email format	Invalid email message
Password wrongpass (existing user)	Incorrect password
Code 000000	Incorrect code
Username maya	Username already taken
Photo over 5MB	File too large
File name containing fail	Upload failed

Use the Demo menu (bottom left on bookings) to see a call 10 minutes away or a live call.

Known Limitations
Brands/Fans switch, "Schedule a brand call" and booking link card are not built
Earnings, summary and barter collaboration cards are not built
Pricing tab is a placeholder
Icons and spacing do not exactly match Figma
Google sign-in, Apple sign-in and video calls are not real
Future Improvements
Complete the missing screens and cards
Match the Figma design more closely
Improve the mobile layout (the side menu is hidden on small screens)
Add a backend for login, data storage and payments
Author

Chetna Salunke – Frontend Developer
