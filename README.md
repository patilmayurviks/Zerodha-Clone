
# 📈 Zerodha Clone – MERN Stack Trading Platform

A full-stack **Zerodha Clone** inspired by the Zerodha trading platform. Developed using the MERN stack, this project includes a landing website, secure user authentication, and an interactive trading dashboard where users can view holdings, positions, orders, and funds.

## 🚀 Live Demo

| Application | Live URL |
|---|---|
| 🌐 Landing Website | [Visit Website](https://zerodha-clone-x9fk.vercel.app/) |
| 📊 Trading Dashboard | [Visit Dashboard](https://zerodha-clone-qa42-five.vercel.app/) |
| 🔗 Backend API | [Visit Backend](https://zerodha-clone-2-p3wc.onrender.com/) |

## 📸 Project Screenshots

### 🏠 Landing Page
![Landing Page](screenshots/home.png)

### 🔐 Signup Page
![Signup](screenshots/signup.png)

### 🔑 Login Page
![Login](screenshots/login.png)

### 📊 Trading Dashboard
![Dashboard](screenshots/dashboard.png)

### 💼 Holdings
![Holdings](screenshots/holdings.png)

### 📝 Orders
![Orders](screenshots/orders.png)

### 👥 Team
![Team](screenshots/team.png)

## ✨ Features

- User Signup and Login
- JWT-based Authentication
- Protected Dashboard
- Holdings Overview
- Positions Overview
- Buy and Sell Order Interfaces
- Order History
- Funds Section
- MongoDB Database Integration
- RESTful API
- Responsive User Interface
- Logout Functionality

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Bootstrap
- Axios
- React Toastify

### Trading Dashboard
- React.js
- Chart.js
- Material UI
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- CORS

### Deployment and Version Control
- Vercel
- Render
- MongoDB Atlas
- Git
- GitHub

## 🏗️ System Architecture

```text
                    USER
                      |
                      ▼
                REACT FRONTEND
                      |
           ┌──────────┴──────────┐
           ▼                     ▼
      LANDING PAGE        TRADING DASHBOARD
                                  |
                                  ▼
                            AXIOS REQUESTS
                                  |
                                  ▼
                           EXPRESS BACKEND
                                  |
                                  ▼
                         JWT AUTHENTICATION
                                  |
                                  ▼
                              MONGOOSE
                                  |
                                  ▼
                              MONGODB
```

### Architecture Overview

1. **Frontend:** React.js provides the landing website and user interface.
2. **Dashboard:** React.js provides the interactive trading dashboard.
3. **Backend:** Node.js and Express.js handle API requests and application logic.
4. **Authentication:** JWT verifies users before allowing protected operations.
5. **Database:** MongoDB stores user information and trading order records.
6. **Deployment:** The frontend and dashboard are hosted on Vercel, while the backend is hosted on Render.

## 🔐 Authentication Flow

```text
             USER SIGNUP
                  |
                  ▼
            EXPRESS BACKEND
                  |
                  ▼
            PASSWORD HASHING
                  |
                  ▼
                MONGODB
                  |
                  ▼
              USER LOGIN
                  |
                  ▼
        CREDENTIAL VERIFICATION
                  |
                  ▼
         JWT TOKEN GENERATION
                  |
                  ▼
          TOKEN SENT TO CLIENT
                  |
                  ▼
         TOKEN STORED LOCALLY
                  |
                  ▼
          PROTECTED DASHBOARD
                  |
                  ▼
       AUTHENTICATED API REQUESTS
```

## 📡 Backend API Endpoints

| HTTP Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/` | Backend health check | No |
| POST | `/signup` | Register a new user | No |
| POST | `/login` | User login | No |
| GET | `/allHoldings` | Retrieve holdings | No |
| GET | `/allPositions` | Retrieve positions | No |
| POST | `/newOrder` | Place a new trading order | Yes |
| GET | `/allOrders` | Retrieve authenticated user's orders | Yes |

### Place a New Order

**Endpoint:** `POST /newOrder`

Example request body:

```json
{
  "name": "TCS",
  "qty": 5,
  "price": 3500,
  "mode": "BUY"
}
```

Authenticated requests include the JWT token in the `Authorization` header.

### Retrieve Order History

**Endpoint:** `GET /allOrders`

The backend verifies the JWT token and retrieves orders associated with the authenticated user.

## 📂 Project Structure

```text
Zerodha-Clone/
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── dashboard/
│   ├── public/
│   ├── src/
│   │   └── components/
│   └── package.json
│
├── bakend/
│   ├── Controllers/
│   ├── Middlewares/
│   ├── model/
│   ├── schemas/
│   ├── util/
│   ├── index.js
│   └── package.json
│
├── screenshots/
│   ├── home.png
│   ├── signup.png
│   ├── login.png
│   ├── dashboard.png
│   ├── holdings.png
│   ├── orders.png
│   └── team.png
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/patilmayurviks/Zerodha-Clone.git

cd Zerodha-Clone
```

### 2. Backend Setup

```bash
cd bakend

npm install
```

Create a `.env` file inside the `bakend` directory.

Add the following environment variables:

```env
PORT=3002
MONGO_URL=your_mongodb_connection_string
TOKEN_KEY=your_secret_key
```

Start the backend:

```bash
npm start
```

The backend runs on:

```text
http://localhost:3002
```

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend

npm install

npm start
```

### 4. Dashboard Setup

Open another terminal from the project root:

```bash
cd dashboard

npm install

npm start
```

**Note:** Run the backend, frontend, and dashboard in separate terminals.

## 🌍 Deployment

| Component | Hosting Platform |
|---|---|
| Landing Website | Vercel |
| Trading Dashboard | Vercel |
| Backend API | Render |
| Database | MongoDB Atlas |

## 🧪 Testing and Validation

The following application workflows should be verified:

- User registration and login.
- JWT token generation and verification.
- Protected dashboard access.
- Buy order submission.
- Sell order submission.
- Order storage in MongoDB.
- User-specific order history retrieval.
- Logout and subsequent login.

Document actual testing results and any outstanding issues before submission.

## ⚠️ Known Limitations

- This is an educational trading platform clone and is not connected to a real stock exchange.
- Trading orders are stored as database records.
- Complete trade settlement, automatic balance updates, and holdings updates are not implemented.
- Holdings and positions are displayed separately from the order-recording functionality.
- Real-time stock market execution is not supported.

## 🤖 AI-Assisted Development

AI-assisted development tools can help with code understanding, debugging, and implementation.

For the Frigga assessment, document actual Code0 activities here:

1. Development task given to Code0.
2. Suggestions provided by Code0.
3. Independent verification performed.
4. Final implementation and outcome.

**Note:** Add 3–5 genuine Code0 activities after using the Code0 VS Code extension. Do not include activities that were not performed.

## 👨‍💻 Author

**Mayur Patil**

Computer Engineering Student  
Dr. D. Y. Patil Institute of Technology, Pune

- **GitHub:** [patilmayurviks](https://github.com/patilmayurviks)
- **LinkedIn:** [Mayur Patil](https://www.linkedin.com/in/mayur-patil-37436b326/)

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.


