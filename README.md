# 🖥️ Load Balanced Node.js & React Application with Round Robin Technique and  Master-Slave Database



---

## Overview

This project demonstrates a **load balanced web application** using **Node.js**, **React.js**, and **MySQL**.  

It implements:

- **Application Load Balancing** across two backend servers  
- **Master-Slave Database Load Balancing** with replication  
- A **React frontend** to add and fetch users  
- Clean UI and environment variable configuration  

---


**Workflow**:

1. Add a user → stored in **Master DB**  
2. Data replicated to **Slave1 & Slave2**  
3. Fetch users → data served from slave DBs  
4. Popups show which server handled the request  

---

## Features

- **Application Load Balancing** – Round-robin request distribution  
- **Database Load Balancing** – Writes → Master, Reads → Slaves  
- **Frontend in React.js** – Add and fetch users with a professional UI  
- **Environment Variables** – `.env` stores database credentials  
- **Fault Tolerance Demo** – Stop a backend server → app still works  

---

## Tech Stack

| Layer           | Technology           |
|-----------------|--------------------|
| Frontend        | React.js           |
| Backend         | Node.js + Express  |
| Database        | MySQL              |
| Load Balancer   | Node.js + Axios    |
| Styling         | CSS                |

---

## Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/shristi76/Load_Balancing.git

cd frontend
download dependencies


Create a .env file:
MASTER_DB_PASSWORD=your_master_password
SLAVE_DB_PASSWORD=your_slave_password
```

## 2️⃣ Backend Setup
```bash
cd load_balancing
cd backend
npm i express dotenv cors mysql2 

Create MySQL databases:
CREATE DATABASE master;
CREATE DATABASE slave1;
CREATE DATABASE slave2;

CREATE TABLE master.users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50)
);

CREATE TABLE slave1.users LIKE master.users;
CREATE TABLE slave2.users LIKE master.users;


start backend server
Open three terminals:

node server1.js
node server2.js
node loadBalancer.js
```

### 3️⃣ Frontend setup
```bash
cd frontend
npm install
npm start

```

### Usage

1.Add User – Enter a name → stored in Master → replicated to Slaves

2.Fetch Users – Click to see users → popup shows which server responded

3.Check Load Balancing – Multiple fetches alternate between Server 1 & Server 2


## Demo



---

<img src="https://github.com/user-attachments/assets/b6cabb19-c576-4fde-bc9f-85e40e1806d9" alt="Add User" width="800"/>

---


<img src="https://github.com/user-attachments/assets/1a75ed49-6763-4c4c-9e2b-56dc746a518a" alt="Fetch Users" width="800"/>

.--



<img src="https://github.com/user-attachments/assets/dcfe2e0c-5489-4ea1-a0df-00c810cffc79" alt="Load Balancer Console" width="900"/>

---



<img src="https://github.com/user-attachments/assets/0ecd5a3a-4e89-411d-8e48-91b1b8764f90" alt="Master DB" width="900"/>

---


<img src="https://github.com/user-attachments/assets/e5434944-455c-4793-a7c8-2280aff4e71b" alt="Slave DBs" width="900"/>

---

### Future Improvements

1.Automatic MySQL replication

2.Backend health checks and server status indicator

3.Authentication using JWT

4.Request logging and analytics

---
### License

This project is open source under MIT License.






