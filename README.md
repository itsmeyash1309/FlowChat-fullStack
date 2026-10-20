# Prismora 💎⚡

<div align="center">
  <img src="frontend/public/prismora-logo.svg" alt="Prismora Logo" width="120" height="120" />
  <h3>Real-Time Messaging, Refracted in Clarity</h3>
  <p>A full-stack, real-time messaging application built on the MERN stack with Socket.IO.</p>
</div>

---

## 🚀 Features

- **⚡ Instant Real-Time Messaging**: Bidirectional, sub-millisecond communication powered by WebSockets via Socket.IO.
- **🟢 Live Online/Offline Presence**: Dynamic connection tracking that broadcasts online presence across connected clients in real time.
- **📬 Smart Unread Message Badges**: MongoDB aggregation pipeline computes unread message counts per contact, with instant zero-reset when conversations are viewed.
- **🔒 Robust Authentication & Security**:
  - Passwords securely salted and hashed using `bcryptjs` (10 rounds).
  - Stateless authentication via JSON Web Tokens (JWT).
  - Protected API routes guarded with reusable Express authorization middleware.
- **🔍 Contact Search & Filtering**: Instant, live client-side contact searching.
- **🎨 Glassmorphic Dark UI**: Modern dark theme with backdrop blur, tailored gradients, and micro-interactions built with React and Tailwind CSS.
- **📱 Responsive Layout**: Fully responsive layout optimized for desktop, tablet, and mobile displays.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **WebSocket Client**: [Socket.IO Client](https://socket.io/docs/v4/client-api/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express 5](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/)
- **Real-Time Engine**: [Socket.IO](https://socket.io/)
- **Security & Auth**: [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken), [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- **CORS & Environment**: [cors](https://github.com/expressjs/cors), [dotenv](https://github.com/motdotla/dotenv)

---

## 📐 Architecture & Flow

```
[ Browser (Prismora Client) ]
        |                 |
        | (REST APIs)     | (WebSockets)
        v                 v
  [ Express App ]     [ Socket.IO Server ]
        |                     |
        +----------+----------+
                   |
                   v
          [ MongoDB Database ]
```

1. **Authentication**: Users sign up or log in via REST endpoints. The server returns a signed JWT, which the client stores in `localStorage` and attaches to subsequent HTTP requests as `Authorization: Bearer <token>`.
2. **WebSocket Handshake**: Upon authentication, the client establishes a Socket.IO connection passing its `userId` in the connection handshake query. The server maps `userId -> socket.id` in memory.
3. **Sending a Message**:
   - The sender posts the message via `POST /api/chat/send/:receiverId`.
   - The server writes the message document to MongoDB.
   - The server queries the receiver's active socket ID and emits a `newMessage` event exclusively to that socket.
   - If the receiver is offline, the message remains safely stored in MongoDB and will appear as unread upon their next login.

---

## 📂 Project Structure

```text
Prismora/
├── frontend/
│   ├── public/              # Static assets & favicon (prismora-logo.svg)
│   ├── src/
│   │   ├── assets/          # Logo, background images, avatars
│   │   ├── components/      # UI Components (ChatContainer, SideBar, UserPlate, MessageTile, FadeIn)
│   │   ├── context/         # State Management (AuthContext, ChatContext)
│   │   ├── pages/           # Pages (HomePage, LoginPage, RegisterPage)
│   │   ├── App.jsx          # App entry route & authentication guards
│   │   ├── index.css        # Global CSS & Tailwind styling
│   │   └── main.jsx         # React root DOM render
│   ├── package.json
│   └── vite.config.js
│
└── server/
    ├── controller/          # Route controllers (userController, messageController)
    ├── database/            # Database connection & Mongoose models (User, Message)
    ├── middlewares/         # Authorization middleware (isAuthorised)
    ├── routes/              # Express routes (userRoutes, messageRoutes)
    ├── package.json
    └── server.js            # Server entry point, HTTP & Socket.IO server setup
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas cluster)
- `npm` or `yarn`

---

### 1. Clone the Repository
```bash
git clone https://github.com/itsmeyash1309/FlowChat-fullStack.git
cd FlowChat-fullStack
```

---

### 2. Configure Environment Variables

#### Backend (`server/.env`)
Create a `.env` file in the `server` directory:
```env
PORT=3000
DB_PASSWORD=your_mongodb_password
JWT_SECRET_KEY=your_super_secret_jwt_key
# Optional: Provide full custom connection string if not using default Atlas cluster
MONGO_URI=mongodb://localhost:27017/prismora
```

#### Frontend (`frontend/.env`)
Create a `.env` file in the `frontend` directory:
```env
VITE_BACKEND_URL=http://localhost:3000
```

---

### 3. Install Dependencies & Run

#### Start Backend:
```bash
cd server
npm install
npm start
```
*The server will start on port `3000` (or your configured `PORT`).*

#### Start Frontend:
```bash
cd ../frontend
npm install
npm run dev
```
*Open [http://localhost:5173](http://localhost:5173) in your browser.*

---

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Register a new user | No |
| `POST` | `/api/auth/login` | Authenticate an existing user | No |
| `GET` | `/api/auth/check` | Verify current JWT token & return user profile | Yes |

### Chat & Message Routes (`/api/chat`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/chat/users` | Fetch sidebar users & unseen message counts | Yes |
| `GET` | `/api/chat/get/:id` | Fetch conversation history with user `:id` | Yes |
| `POST` | `/api/chat/send/:id` | Send a new message to user `:id` | Yes |
| `PUT` | `/api/chat/mark/:id` | Mark message `:id` as seen | Yes |

---

## 🔌 WebSocket Events (Socket.IO)

| Event Name | Direction | Payload | Description |
| :--- | :--- | :--- | :--- |
| `connection` | Client -> Server | Handshake Query: `{ userId }` | Registers user's active socket |
| `getOnlineUsers` | Server -> Client | `string[]` (Array of user IDs) | Broadcasts all currently connected user IDs |
| `newMessage` | Server -> Client | `Message` object | Emitted to receiver when a new message is sent |
| `disconnect` | Client -> Server | - | Cleans up user socket and broadcasts updated online list |

---

## 🧪 Testing & Verification

Run frontend linting and build checks:
```bash
cd frontend
npm run lint    # ESLint code style and React hook checks
npm run build   # Production bundle verification
```

To test real-time features:
1. Open [http://localhost:5173](http://localhost:5173) in a standard browser window and register **User A**.
2. Open an **Incognito / Private window** and register **User B**.
3. Verify that each user sees the other as **Online** with green indicators.
4. Send a message from User B to User A and observe the instant delivery and unread counter badge.

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).
