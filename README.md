# 📊 AI-Powered Feedback Analyzer

A full-stack intelligent feedback management and analytics platform. The application uses Machine Learning (NLP) to automatically analyze customer/employee feedback, classify sentiments (Positive, Neutral, Negative), categorize topics (Product, Support, Billing, Feature Request, Bug Report, etc.), and present actionable insights through an interactive dashboard.

---

## ✨ Features

- **🤖 Automated NLP Sentiment & Category Classification**: ML models classify sentiment and category in real-time upon submission.
- **📈 Interactive Analytics Dashboard**: Visual charts for sentiment distribution, category breakdowns, department trends, and volume over time using Recharts.
- **📝 Feedback Submission & Tracking**: Streamlined portal for submitting feedback with instant AI feedback preview.
- **🔐 JWT Authentication & Role-Based Access**: Role-based access control (Admin, Manager, User) securing sensitive operations.
- **👥 User & Department Management**: Admin controls for managing team members and system accounts.
- **🗄️ MySQL Relational Persistence**: Structured schema for users, feedback entries, categories, and audit logs.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data Visualization**: Recharts
- **HTTP Client**: Axios
- **Routing**: React Router DOM v6

### Backend
- **Framework**: Python Flask + Flask-CORS
- **Machine Learning**: scikit-learn, joblib, pandas, numpy
- **Database**: MySQL with PyMySQL
- **Authentication**: PyJWT + Werkzeug Security
- **Configuration**: python-dotenv

---

## 📁 Project Structure

```
FeedbackAnalyzer/
├── backend/
│   ├── data/
│   │   ├── feedback_dataset.csv   # Training dataset
│   │   └── schema.sql             # MySQL schema definitions
│   ├── models/
│   │   ├── category_model.pkl     # Trained category classifier
│   │   └── sentiment_model.pkl    # Trained sentiment classifier
│   ├── .env.example               # Backend environment template
│   ├── app.py                     # Flask application & API routes
│   ├── db.py                      # Database connection & init helper
│   ├── model.py                   # ML model inference & training logic
│   └── requirements.txt           # Python dependencies
├── frontend/
│   ├── public/                    # Static assets
│   ├── src/
│   │   ├── components/            # Reusable UI components
│   │   ├── context/               # Auth & State contexts
│   │   ├── pages/                 # Application views (Dashboard, Analytics, etc.)
│   │   ├── services/              # API clients
│   │   ├── App.jsx                # Root router & layout
│   │   └── main.jsx               # Entry point
│   ├── package.json               # Frontend dependencies & scripts
│   ├── tailwind.config.js         # Tailwind configuration
│   └── vite.config.js             # Vite configuration
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Python 3.10+](https://www.python.org/)
- [Node.js 18+](https://nodejs.org/) and npm
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)

---

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate a virtual environment:**
   ```bash
   # Windows
   python -m venv venv
   .\venv\Scripts\activate

   # macOS / Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   Copy `.env.example` to `.env` and update your database credentials:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your MySQL connection details:
   ```env
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=SmartFeedbackDB
   SECRET_KEY=your_secret_jwt_key_here
   FLASK_PORT=5000
   ```

5. **Start the Flask server:**
   ```bash
   python app.py
   ```
   The backend will be running at `http://127.0.0.1:5000`.

---

### 2. Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and visit `http://localhost:5173`.

---

## 📄 License
This project is licensed under the MIT License.
