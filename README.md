# 📦 Realtime Orders Dashboard

A realtime order tracking dashboard built using Node.js, Express, PostgreSQL, Socket.IO, and PostgreSQL LISTEN/NOTIFY triggers.

This project demonstrates an event-driven backend architecture where database changes are propagated to connected clients instantly without requiring page refreshes.

---

# 🚀 Features

- Realtime order updates using WebSockets
- PostgreSQL LISTEN / NOTIFY integration
- Insert, Update, Delete order operations
- Live dashboard synchronization
- Persistent order data after refresh
- Search orders by customer name or order ID
- Modern responsive dashboard UI
- Event-driven backend architecture

---

# 🛠 Tech Stack

## Backend
- Node.js
- Express.js
- PostgreSQL
- Socket.IO

## Frontend
- HTML
- CSS
- Vanilla JavaScript

## Database Features
- PostgreSQL Triggers
- LISTEN / NOTIFY

---

# ⚡ Architecture Flow

```text
Client Action
      ↓
REST API Request
      ↓
PostgreSQL Database
      ↓
Database Trigger Fires
      ↓
pg_notify() sends event
      ↓
Node.js LISTEN receives event
      ↓
Socket.IO broadcasts update
      ↓
Connected clients update instantly
```

---

# 📂 Project Structure

```text
realtime-orders/
│
├── client/
│   └── index.html
│
├── server/
│   ├── db.js
│   ├── listener.js
│   └── server.js
│
├── sql/
│   └── setup.sql
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

# 🔧 Setup Instructions

## 1. Clone Repository

```bash
git clone https://github.com/vedangi1009/RealTime-Orders.git
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Create PostgreSQL Database

```sql
CREATE DATABASE realtime_orders;
```

---

## 4. Run SQL Setup

```bash
psql -U postgres -d realtime_orders -f sql/setup.sql
```

---

## 5. Configure Environment Variables

Create `.env` file:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=realtime_orders
DB_PASSWORD=your_password
DB_PORT=5432
```

---

## 6. Start Server

```bash
node server/server.js
```

---

## 7. Open Frontend

Open:

```text
client/index.html
```

using Live Server.

---

# 📡 API Endpoints

## Get All Orders

```http
GET /orders
```

---

## Create Order

```http
POST /orders
```

### Request Body

```json
{
  "customer_name": "Rahul",
  "product_name": "iPhone 15",
  "status": "pending"
}
```

---

## Update Order Status

```http
PUT /orders/:id
```

### Request Body

```json
{
  "status": "delivered"
}
```

---

## Delete Order

```http
DELETE /orders/:id
```

---

# 🔄 Realtime Functionality

This project uses PostgreSQL triggers combined with LISTEN / NOTIFY to achieve realtime synchronization.

Whenever:
- a new order is inserted
- an order is updated
- an order is deleted

PostgreSQL automatically emits an event notification.

The Node.js backend listens for these notifications and broadcasts updates to all connected clients using Socket.IO.

---

# 📈 Scalability Considerations

The architecture is designed to be modular and scalable:

- Database events are decoupled from frontend clients
- WebSocket broadcasting enables realtime multi-client synchronization
- LISTEN / NOTIFY reduces unnecessary polling
- Backend logic is separated into modular files
- Environment variables improve deployment flexibility

Potential future improvements:
- Redis Pub/Sub
- Kafka event streaming
- Docker containerization
- Authentication & authorization
- Pagination & filtering
- Deployment on cloud platforms

---

# 📷 Dashboard Preview

![Dashboard Preview](dashboard.png)

# 👨‍💻 Author

Vedangi