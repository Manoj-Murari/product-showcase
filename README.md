## 🛒 Product Showcase & Enquiry App

This is a full-stack application built to demonstrate proficiency in React, Node.js (Express), and SQLite. It simulates an e-commerce product listing and customer enquiry system[cite: 4, 157].

-----

### **✨ Features**

  * **Product Listing:** Browse sample products with images, descriptions, and prices[cite: 171].
  * **Search & Filter:** Filter the product list by name and category[cite: 172].
  * **Enquiry System:** Submit enquiries for specific products via a modal form[cite: 177].
  * **Admin Dashboard:** Basic API endpoint to fetch and view all submitted enquiries[cite: 167, 193].
  * **Responsive Design:** Optimized for both mobile and desktop views[cite: 184].

### **🛠️ Tech Stack**

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Frontend** | React (Vite) | UI components and API consumption [cite: 11] |
| **Backend** | Node.js (Express) | REST API and server logic [cite: 12] |
| **Database** | SQLite3 | Local SQL-based data persistence [cite: 13, 159] |
| **Styling** | Vanilla CSS | Styling and responsiveness [cite: 185] |

-----

### **🚀 Setup & Run Instructions**

Follow these steps in **two separate terminal windows** to run the application locally.

#### **1. Backend Setup (Terminal 1)**

1.  Navigate to the backend folder:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server (this automatically creates and seeds the `products.db` file):
    ```bash
    node index.js
    ```
    *(The server runs on **http://localhost:3001**)*

#### **2. Frontend Setup (Terminal 2)**

1.  Open a **new** terminal and navigate to the frontend folder:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the React application:
    ```bash
    npm run dev
    ```
4.  Open the link provided (usually **http://localhost:5173**) in your browser.

-----

### **📝 Assumptions & Trade-offs**

| Item | Assumption/Trade-off | Justification |
| :--- | :--- | :--- |
| **Authentication** | The `/admin` enquiry endpoint is **open** (no login/token required)[cite: 167]. | Prioritized core functionality within the suggested time guidelines[cite: 158]. |
| **Pagination** | Client-side pagination/filtering is used for simplicity[cite: 173]. | Faster implementation; server-side pagination is listed as a bonus task[cite: 213]. |
| **Image Hosting** | Image URLs are pulled from public internet sources (Unsplash). | Used external links instead of local file uploads to streamline setup[cite: 214]. |
| **Validation** | Basic client-side validation is implemented, with basic server-side checks[cite: 180, 194]. | Sufficient for the MVP requirements. |

-----

### **🔮 Improvements with More Time**

With more time, I would focus on:

1.  **Authentication:** Implementing a simple token-based system for the `/api/enquiries` (admin) endpoint[cite: 212].
2.  **Server-Side Logic:** Moving pagination and advanced filtering logic to the Node.js backend to improve performance for larger datasets[cite: 213].
3.  **Testing:** Adding unit tests for backend API endpoints using Jest/Supertest[cite: 215].

