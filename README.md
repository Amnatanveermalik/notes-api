# 📝 Notes REST API

A lightweight, robust RESTful API built with **Node.js** and **Express.js**. This application implements full CRUD (Create, Read, Update, Delete) functionality for managing notes, complete with request body validation, route modularization, and standard HTTP status code handling.

---

## 🚀 Features

- **Full CRUD Support**: Manage notes seamlessly using standard REST endpoints.
- **In-Memory Data Store**: Fast prototyping without initial database dependencies.
- **Input Validation**: Rejects invalid payloads missing required fields.
- **Modular Routing**: Clean separation of concerns using Express `Router` and dedicated controllers.
- **Standard HTTP Codes**: Returns clear status indicators (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`).

---

## 🛠️ Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Development Utility:** Nodemon
* **Testing Tool:** Postman

---

## 📁 Project Structure

```text
notes-api/
├── controllers/
│   └── notesController.js   # Business logic, data array, and CRUD operations
├── routes/
│   └── notes.js            # Express router mapping routes to controller functions
├── .gitignore               # Excludes node_modules from git
├── package.json             # Dependencies and scripts
├── README.md                # Project documentation
└── server.js                # App entry point, global middleware, server listener
