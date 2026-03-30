# 🏠 Nestigo — Find Your Perfect Nest Around the World

Nestigo is a **full-stack Airbnb-inspired web application** that allows users to explore, create, and review property listings from around the world. Built using **Node.js, Express, MongoDB, and EJS**, it delivers a seamless and interactive user experience.

---

## ✨ Key Features

### 🏡 Listings Management

- Full **CRUD functionality** (Create, Read, Update, Delete)
- Add detailed listings with images, location, and category
- Live **image preview** while adding/editing listings

### ⭐ Reviews & Ratings

- Add and delete reviews
- Interactive **star rating slider**
- Automatic **average rating calculation**

### 🔍 Search & Filters

- Search listings by:
  - Title
  - Location
  - Country

- Filter listings by categories:
  - Beach 🌊
  - Mountain ⛰️
  - City 🏙️
  - Countryside 🌾
  - Desert 🏜️
  - Forest 🌲
  - Other

### 💬 User Experience

- Flash messages for success/error feedback
- Custom error handling pages
- Fully **responsive design** (mobile-friendly)

### 🛡️ Validation & Security

- **Client-side validation** (Bootstrap)
- **Server-side validation** (Joi)
- Structured error handling using custom utilities

---

## 🛠️ Tech Stack

| Layer      | Technology                     |
| ---------- | ------------------------------ |
| Runtime    | Node.js                        |
| Framework  | Express.js                     |
| Database   | MongoDB + Mongoose             |
| Templating | EJS + EJS-Mate                 |
| Validation | Joi + Bootstrap                |
| Styling    | Bootstrap 5 + Custom CSS       |
| Icons      | Bootstrap Icons + Font Awesome |

---

## 📁 Project Structure

```
Nestigo_FullStack/
│── app.js                # Entry point
│── schema.js             # Joi validation schemas
│── package.json
│── .gitignore
│
├── Models/
│   ├── listing.js        # Listing model
│   └── review.js         # Review model
│
├── routes/
│   ├── listing.js        # Listing routes
│   └── review.js         # Review routes
│
├── utils/
│   ├── expressError.js   # Custom error class
│   └── wrapAsync.js      # Async wrapper
│
├── init/
│   ├── data.js           # Sample data
│   └── index.js          # Seeder script
│
├── public/
│   ├── CSS/style.css
│   ├── JS/script.js
│   └── images/
│
└── views/
    ├── error.ejs
    ├── layouts/
    ├── includes/
    └── listings/
```

---

## 🚀 Getting Started

### 📌 Prerequisites

- Node.js (v18+)
- MongoDB (running locally on port 27017)

---

### ⚙️ Installation

```bash
# Clone the repository
git clone https://github.com/your-username/nestigo.git

# Navigate into the project
cd nestigo

# Install dependencies
npm install
```

---

### 🌱 Seed Database (Optional)

```bash
node init/index.js
```

---

### ▶️ Run the Application

```bash
node app.js
```

Open your browser and visit:

```
http://localhost:8080
```

---

## 🔗 API Routes

### 📍 Listings

| Method | Route              | Description       |
| ------ | ------------------ | ----------------- |
| GET    | /listings          | Get all listings  |
| GET    | /listings/new      | New listing form  |
| POST   | /listings          | Create listing    |
| GET    | /listings/:id      | View listing      |
| GET    | /listings/:id/edit | Edit listing form |
| PUT    | /listings/:id      | Update listing    |
| DELETE | /listings/:id      | Delete listing    |

---

### ⭐ Reviews

| Method | Route                           | Description   |
| ------ | ------------------------------- | ------------- |
| POST   | /listings/:id/reviews           | Add review    |
| DELETE | /listings/:id/reviews/:reviewId | Delete review |

---

## ⚙️ Environment Variables

Currently using local MongoDB:

```
mongodb://127.0.0.1:27017/Nestigo
```

For production, create a `.env` file:

```
MONGO_URL=your_mongodb_atlas_url
SESSION_SECRET=your_secret_key
```

Update `app.js`:

```js
const mongo_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/Nestigo";
```

---

## 📸 Future Improvements

- 🔐 User authentication (login/signup)
- ❤️ Wishlist / favorites
- 📍 Map integration (Google Maps)
- ☁️ Image upload (Cloudinary)
- 🌐 Deployment (Render / Vercel)

---

## 🙌 Acknowledgements

- Bootstrap 5
- Unsplash (for sample images)
- Bootstrap Icons
- Font Awesome

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 💡 Author

Built with ❤️ by Sohan Barat

If you like this project, consider giving it a ⭐ on GitHub!
