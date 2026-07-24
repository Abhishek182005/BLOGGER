# 📝 MERN Blogger

A fully-featured, modern blogging platform built with the **MERN** stack (MongoDB, Express, React, Node.js) featuring rich aesthetics, AI integrations, and real-time interaction capabilities.

## ✨ Features

- **AI Co-Author** 🤖: Supercharge your writing with an integrated AI assistant powered by the Google Gemini API. Let AI summarize, generate ideas, or help you write paragraphs right in the editor.
- **Premium Aesthetics** 🎨: A sleek, modern design with smooth gradients, micro-animations, and a beautiful grid layout.
- **Dark/Light Mode** 🌗: Built-in theme toggler using Tailwind CSS, with preferences saved locally for a personalized reading experience.
- **Category Filtering** 🏷️: Dynamically generated categories allow readers to easily filter and discover content they love.
- **Reading Statistics** 📊: Automatically calculates and displays the estimated reading time and tracks total views for every post.
- **Article Dependencies** 🔗: Authors can link "Prerequisite" articles, guiding readers through a structured learning path.
- **Secure File Uploads** 📁: Robust image uploading system utilizing `uuid` to generate secure, unique filenames and prevent collisions.
- **Advanced Security & API Limits** 🛡️: Protected with `express-rate-limit` against brute-force attacks, alongside centralized error-handling middleware.

## 🛠️ Tech Stack

### Frontend (Client)
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS, Vanilla CSS
- **Routing**: React Router DOM
- **State Management**: React Context API (ThemeContext, UserContext)
- **Icons**: React Icons
- **HTTP Client**: Axios

### Backend (Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ORM)
- **Authentication**: JWT (JSON Web Tokens), bcrypt for password hashing
- **File Uploads**: Multer
- **AI Integration**: `@google/genai` (Google Gemini API)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/en/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas URL)
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey) for the AI Co-Author feature.

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone https://github.com/your-username/blogger.git
   cd BLOGGER
   ```

2. **Setup the Backend (Server)**:
   ```bash
   cd server
   npm install
   ```
   - Create a `.env` file inside the `server` directory and add the following variables:
     ```env
     PORT=5000
     MONGO_URL=your_mongodb_connection_string
     SECRET=your_jwt_secret_key
     CORS_ORIGIN=http://localhost:5173
     GEMINI_API_KEY=your_gemini_api_key_here
     ```
   - Start the server:
     ```bash
     npm start
     ```

3. **Setup the Frontend (Client)**:
   ```bash
   cd client
   npm install
   ```
   - Make sure your backend is running, then start the frontend development server:
     ```bash
     npm run dev
     ```
   - The application will be available at `http://localhost:5173`.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📄 License

This project is open-source and available under the [ISC License](LICENSE).