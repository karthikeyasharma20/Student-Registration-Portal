# MIT Campus CRM & Developer Hub

A high-fidelity React Single Page Application (SPA) dashboard containing campus utility managers and a developer playground. 

---

## 🚀 Key Modules Included

1. **Student Registration Portal (CRM)**: Complete CRUD (Create, Read, Update, Delete) capability. Features searching, course filtering, GPA visualization, and profile statuses.
2. **Leave Management System**: Staff/Student leave requests containing reason forms and an administrator review approval/rejection panel.
3. **Placement Board (Job Tracker)**: A visual recruitment Kanban pipeline staging roles (Applied, Tech Round, Interviewing, Offered, Rejected) with stage transition buttons.
4. **Campus Utility Complaints**: A safety and infrastructural issue logger (e.g., Gas Pipeline Leak, Electrical Issues) with real-time status tracks and admin resolution notes.
5. **MongoDB CRUD Shell Console**: Interactive query console where users can run `db.students.find()`, `db.complaints.find()`, etc., alongside a live collections JSON inspector and application driver query logs.
6. **Developer Documentation**: Educational panel detailing the MIT License terms and conditions in JS ecosystems, alongside copy-pasteable Git commands.

---

## 🛠️ Tech Stack & Architecture

- **Bundler & Tooling**: Vite + React
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (CSS Variables, Flexbox, Grid, Glassmorphism, animations)
- **Database Backend**: In-browser local database utilizing `localStorage` to allow quick zero-config setup without external MongoDB installations.

---

## 💻 Setup and Run Instructions

### 1. Install Dependencies
Run the command below in the project directory:
```bash
npm install
```

### 2. Run Locally in Development Mode
Execute the local dev server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

### 3. Build for Production
To bundle and compile the application for static hosting:
```bash
npm run build
```

---

## 📄 License

This project is open-source and licensed under the terms of the **MIT License**. You are free to use, modify, distribute, and sell this software, provided you retain the original copyright notice.
