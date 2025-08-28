# 🚚 FleetLink - Logistics Vehicle Booking System

FleetLink is a **full-stack logistics vehicle booking system** for B2B
clients.\
It enables administrators to **manage fleets**, **check availability**,
and **book vehicles** with proper validations and conflict prevention.

------------------------------------------------------------------------

## 📘 Scenario

Your company needs a **reliable logistics system** to manage and book
vehicles.\
FleetLink provides:

-   ✅ Vehicle management\
-   ✅ Availability checking\
-   ✅ Booking with conflict prevention

------------------------------------------------------------------------

## 🎯 Objectives

### 🔧 Backend (Node.js + MongoDB)

-   Add vehicles, check availability, and handle bookings\
-   Prevent overlapping bookings\
-   Ensure data integrity

### 🎨 Frontend (React.js)

-   Add new vehicles\
-   Search vehicles by route, capacity, and start time\
-   View available vehicles with estimated ride duration\
-   Book selected vehicles

### 🧪 Testing (Jest)

-   Validate booking logic\
-   Prevent double-booking race conditions

------------------------------------------------------------------------

## 📦 Tech Stack

-   **Frontend:** React.js\
-   **Backend:** Node.js + Express\
-   **Database:** MongoDB\
-   **Testing:** Jest

------------------------------------------------------------------------

## 🔧 Backend APIs

### 1. ➕ Add Vehicle

**POST** `/api/vehicles`

**Request**

``` json
{
  "name": "Tata Truck XL",
  "capacityKg": 1200,
  "tyres": 6
}
```

**Response**

``` json
{
  "_id": "64fabc1234",
  "name": "Tata Truck XL",
  "capacityKg": 1200,
  "tyres": 6
}
```

------------------------------------------------------------------------

### 2. 🔍 Find Available Vehicles

**GET** `/api/vehicles/available`

**Query Params Example:**

    ?capacityRequired=500&fromPincode=110001&toPincode=110045&startTime=2023-10-27T10:00:00Z

**Response (200 OK)**

``` json
[
  {
    "_id": "64fabc1234",
    "name": "Tata Truck XL",
    "capacityKg": 1200,
    "tyres": 6,
    "estimatedRideDurationHours": 4
  }
]
```

------------------------------------------------------------------------

### 3. 📦 Book a Vehicle

**POST** `/api/bookings`

**Request**

``` json
{
  "vehicleId": "64fabc1234",
  "fromPincode": "110001",
  "toPincode": "110045",
  "startTime": "2023-10-27T10:00:00Z",
  "customerId": "cust_9876"
}
```

**Response (201 Created)**

``` json
{
  "_id": "bk_123456",
  "vehicleId": "64fabc1234",
  "fromPincode": "110001",
  "toPincode": "110045",
  "startTime": "2023-10-27T10:00:00Z",
  "endTime": "2023-10-27T14:00:00Z",
  "customerId": "cust_9876"
}
```

**Error Responses**\
- `409 Conflict` → Vehicle already booked\
- `404 Not Found` → Vehicle ID doesn't exist

------------------------------------------------------------------------

## 🧪 Unit Tests

-   ✅ `POST /api/vehicles` → Validation\
-   ✅ `GET /api/vehicles/available` → Overlap check\
-   ✅ `POST /api/bookings` → Success & conflict

------------------------------------------------------------------------

## 🖥️ Frontend Features

-   ➕ **Add Vehicle Page** → Form submission (`/api/vehicles`)\
-   🔍 **Search & Book Page** → (`/api/vehicles/available`)\
-   📢 **Booking confirmation/error messages**

------------------------------------------------------------------------

## 🚀 Getting Started

### 1️⃣ Clone Repository

``` bash
git clone https://github.com/your-username/fleetlink.git
cd fleetlink
```

### 2️⃣ Backend Setup

``` bash
cd backend
npm install
npm start
```

### 3️⃣ Frontend Setup

``` bash
cd frontend
npm install
npm start
```

------------------------------------------------------------------------

## 📜 License

This project is licensed under the **MIT License**.

------------------------------------------------------------------------

👨‍💻 Built with ❤️ for logistics management.
