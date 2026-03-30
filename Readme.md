🏠 Nestigo — Find Your Perfect Nest Around the World
Nestigo is a full-stack Airbnb-inspired property listing web application built with Node.js, Express, MongoDB, and EJS. Users can browse, create, edit, delete property listings and leave reviews with star ratings.

✨ Features

📋 Full CRUD — Create, Read, Update, Delete listings
⭐ Reviews & Ratings — Add and delete reviews with a 1–5 star rating
🔍 Search — Filter listings by title, location, or country
🏷️ Category Filter — Browse by Beach, Mountain, City, Countryside, Desert, Forest, Other
💬 Flash Messages — Success/error feedback on every action
🖼️ Image Preview — Live image URL preview when adding/editing listings
⭐ Live Star Slider — Interactive star preview while rating
📊 Average Rating — Auto-calculated average displayed on each listing
✅ Validation — Client-side (Bootstrap) + server-side (Joi) validation
🛡️ Error Handling — Custom error pages with helpful messages
📱 Responsive — Mobile-friendly layout with Bootstrap 5


🛠️ Tech Stack
LayerTechnologyRuntimeNode.jsFrameworkExpress.jsDatabaseMongoDB + MongooseTemplatingEJS + EJS-Mate (layouts)ValidationJoi (server) + Bootstrap (client)StylingBootstrap 5 + Custom CSSIconsBootstrap Icons + Font Awesome

📁 Project Structure
Nestigo_FullStack/
├── app.js                  # Express app entry point
├── schema.js               # Joi validation schemas
├── package.json
├── .gitignore
│
├── Models/
│   ├── listing.js          # Listing Mongoose model
│   └── review.js           # Review Mongoose model
│
├── routes/
│   ├── listing.js          # All listing routes (CRUD + search)
│   └── review.js           # Review routes (add / delete)
│
├── utils/
│   ├── expressError.js     # Custom error class
│   └── wrapAsync.js        # Async error wrapper
│
├── init/
│   ├── data.js             # Sample seed data
│   └── index.js            # DB seeder script
│
├── public/
│   ├── CSS/style.css       # Custom styles
│   ├── JS/script.js        # Client-side JS (validation, slider, preview)
│   └── images/             # Logo assets
│
└── views/
    ├── error.ejs
    ├── layouts/
    │   └── boilerplate.ejs
    ├── includes/
    │   ├── navbar.ejs
    │   └── footer.ejs
    └── listings/
        ├── index.ejs       # All listings + search + filter
        ├── show.ejs        # Single listing + reviews
        ├── new.ejs         # Create listing form
        └── edit.ejs        # Edit listing form

🚀 Getting Started
Prerequisites

Node.js (v18+)
MongoDB (running locally on port 27017)

Installation
bash# 1. Clone the repository
git clone https://github.com/your-username/nestigo.git
cd nestigo

# 2. Install dependencies
npm install

# 3. Seed the database with sample listings (optional)
node init/index.js

# 4. Start the server
node app.js
Visit the app
Open your browser and go to:
http://localhost:8080

🔗 Routes
Listings
MethodRouteDescriptionGET/listingsAll listings (+ search)GET/listings/newNew listing formPOST/listingsCreate listingGET/listings/:idShow listingGET/listings/:id/editEdit listing formPUT/listings/:idUpdate listingDELETE/listings/:idDelete listing
Reviews
MethodRouteDescriptionPOST/listings/:id/reviewsAdd reviewDELETE/listings/:id/reviews/:reviewIdDelete review

🌱 Seeding Sample Data
To populate the database with sample listings:
bashnode init/index.js
This will clear existing listings and insert the sample data from init/data.js.

📌 Environment
The MongoDB connection string is currently hardcoded for local development:
mongodb://127.0.0.1:27017/Nestigo
For production, move it to a .env file:
envMONGO_URL=your_mongodb_atlas_url
SESSION_SECRET=your_secret_key
And update app.js:
jsconst mongo_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/Nestigo";

🙌 Acknowledgements

Bootstrap 5
Unsplash — default listing images
Bootstrap Icons
Font Awesome


📄 License
This project is open source and available under the MIT License.