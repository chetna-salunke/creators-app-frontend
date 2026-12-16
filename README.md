Creators.app (Frontend Assignment)

A website where a creator can make an account and manage paid calls with fans and brands. This is only the frontend. There is no backend, so no data is saved. If you refresh, it starts again.

Technologies used
React 18 (screens and components)
JavaScript (JSX)
CSS (all styling, in src/s.css)
Vite (runs and builds the project)
Google Fonts (Inter)
What is what
index.html: the main page
src/main.jsx: starts the app, shows login or bookings
src/Auth.jsx: landing, login, signup, profile and website preview
src/Bookings.jsx: bookings dashboard and availability
src/s.css: design (colours, spacing, layout)
package.json: project settings and libraries
How to run

Install Node.js 18 or newer, open this folder in a terminal, then:

npm install
npm run dev
How to log in (demo)

No real account is needed.

Old user: email aanya@example.com, any password except wrongpass
New user: any other email, password like Test@1234
Phone: any 10 digit number, then any 6 digit code except 000000
Then add a photo, name and username, and click Continue
Shortcut to bookings: add #bookings to the end of the URL
What you will see
Landing page
Sign in or sign up
Complete your profile and crop the photo
Website preview with colour and font choice
Bookings: first screen, call requests, accept or decline, upcoming calls
Availability: weekly hours, copy hours, unavailable days, save
How to test errors
Wrong email format: "valid email" message
Password wrongpass (old user): wrong password
Code 000000: wrong code
Username maya: already taken
Photo over 5MB: too large
File name containing fail: upload failed
Bottom left "Demo" menu: call in 10 minutes, or call live
Not finished yet
Brands/Fans switch, "Schedule a brand call", booking link card
Earnings and summary cards, barter collaborations card
Pricing tab (only a simple placeholder)
Proper icons and exact Figma spacing
Google, Apple and video calls are not real
Future additions
Add the unfinished items above
Match the Figma design more closely
Better mobile layout (the side menu is hidden on small screens now)
Backend for real login, saving data and payments