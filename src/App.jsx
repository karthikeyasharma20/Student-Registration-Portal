import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  FileText, 
  Briefcase, 
  AlertTriangle, 
  Terminal as TerminalIcon, 
  Info, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Clipboard, 
  Clock, 
  Database, 
  ArrowRight,
  Sparkles,
  CheckCircle,
  HelpCircle,
  FileSpreadsheet,
  GitBranch,
  ExternalLink
} from 'lucide-react';
import './App.css';

// Default initial datasets (MOCK MongoDB)
const INITIAL_STUDENTS = [
  { id: '1', Name: 'Karthik Raja', Email: 'karthik@example.edu', StudentID: 'MIT-2026-081', Course: 'Computer Science', GPA: 3.9, Phone: '+91 98765 43210', Status: 'Active', RegDate: '2026-02-14' },
  { id: '2', Name: 'Aisha Rahman', Email: 'aisha@example.edu', StudentID: 'MIT-2026-023', Course: 'Mechanical Engineering', GPA: 3.7, Phone: '+1 (555) 018-9201', Status: 'Active', RegDate: '2026-03-01' },
  { id: '3', Name: 'Brandon Vance', Email: 'brandon@example.edu', StudentID: 'MIT-2026-104', Course: 'Electrical Engineering', GPA: 3.2, Phone: '+1 (555) 017-4821', Status: 'Suspended', RegDate: '2026-01-20' }
];

const INITIAL_LEAVES = [
  { id: '1', Name: 'Aisha Rahman', LeaveType: 'Sick Leave', StartDate: '2026-07-10', EndDate: '2026-07-12', Reason: 'Dental surgery recovery', Status: 'Pending' },
  { id: '2', Name: 'Brandon Vance', LeaveType: 'Casual Leave', StartDate: '2026-07-15', EndDate: '2026-07-16', Reason: 'Attending sister\'s wedding', Status: 'Approved' }
];

const INITIAL_JOBS = [
  { id: '1', Company: 'Google', Role: 'Software Engineer', Package: '$150,000', Location: 'Mountain View, CA', Stage: 'Interviewing', ApplicantName: 'Karthik Raja' },
  { id: '2', Company: 'Microsoft', Role: 'Frontend Developer', Package: '$130,000', Location: 'Redmond, WA', Stage: 'Offered', ApplicantName: 'Aisha Rahman' },
  { id: '3', Company: 'Meta', Role: 'Systems Programmer', Package: '$160,000', Location: 'Menlo Park, CA', Stage: 'Applied', ApplicantName: 'Brandon Vance' }
];

const INITIAL_COMPLAINTS = [
  { id: '1', Title: 'Gas Leakage near Cafeteria Pipeline', Category: 'Pipeline Leak', Urgency: 'High', Description: 'Strong smell of LPG gas near the main kitchen connection pipe.', Status: 'Submitted', CreatedAt: '2026-07-07', Resolution: '' },
  { id: '2', Title: 'Wi-Fi router down in Hostel Block C', Category: 'Wi-Fi Outage', Urgency: 'Medium', Description: 'No internet access on 3rd floor since yesterday evening.', Status: 'In Progress', CreatedAt: '2026-07-08', Resolution: '' }
];

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Data States (Simulated Database loaded from localStorage or defaults)
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('db_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });
  
  const [leaves, setLeaves] = useState(() => {
    const saved = localStorage.getItem('db_leaves');
    return saved ? JSON.parse(saved) : INITIAL_LEAVES;
  });
  
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem('db_jobs');
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });
  
  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem('db_complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  // DB Log States (For MongoDB CRUD console view)
  const [dbLogs, setDbLogs] = useState([
    { id: 1, time: new Date().toLocaleTimeString(), query: 'db.connect("mongodb://localhost:27017/campus_crm")', result: 'Connected to campus_crm database (simulation)' }
  ]);
  
  // Interactive MongoDB Terminal States
  const [terminalLines, setTerminalLines] = useState([
    { type: 'system', text: 'MongoDB Shell v6.0.5' },
    { type: 'system', text: 'Type "db.help()" to view list of available operations.' },
    { type: 'system', text: 'Connecting to: mongodb://127.0.0.1:27017/campus_crm' }
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const [expandedCollection, setExpandedCollection] = useState(null);

  // Forms / Modals States
  const [studentSearch, setStudentSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');
  const [toastMsg, setToastMsg] = useState(null);
  
  // Student modal states
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [studentForm, setStudentForm] = useState({ Name: '', Email: '', StudentID: '', Course: 'Computer Science', GPA: '', Phone: '', Status: 'Active' });
  const [editingStudentId, setEditingStudentId] = useState(null);

  // Leave modal states
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [leaveForm, setLeaveForm] = useState({ Name: '', LeaveType: 'Sick Leave', StartDate: '', EndDate: '', Reason: '' });

  // Job modal states
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [jobForm, setJobForm] = useState({ Company: '', Role: '', Package: '', Location: '', Stage: 'Applied', ApplicantName: '' });

  // Complaint modal states
  const [isComplaintModalOpen, setIsComplaintModalOpen] = useState(false);
  const [complaintForm, setComplaintForm] = useState({ Title: '', Category: 'Pipeline Leak', Urgency: 'High', Description: '' });

  // Sync state to localStorage & log MongoDB queries
  useEffect(() => {
    localStorage.setItem('db_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('db_leaves', JSON.stringify(leaves));
  }, [leaves]);

  useEffect(() => {
    localStorage.setItem('db_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('db_complaints', JSON.stringify(complaints));
  }, [complaints]);

  // Toast helper
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 3000);
  };

  // Log MongoDB Query function
  const logMongoQuery = (query, resultSummary) => {
    const newLog = {
      id: Date.now(),
      time: new Date().toLocaleTimeString(),
      query,
      result: resultSummary
    };
    setDbLogs(prev => [newLog, ...prev].slice(0, 50));
  };

  // Student CRUD Operations
  const handleStudentSubmit = (e) => {
    e.preventDefault();
    if (editingStudentId) {
      // Update
      const oldStudent = students.find(s => s.id === editingStudentId);
      const updated = students.map(s => s.id === editingStudentId ? { ...s, ...studentForm, id: editingStudentId } : s);
      setStudents(updated);
      logMongoQuery(
        `db.students.updateOne({ _id: "${editingStudentId}" }, { $set: ${JSON.stringify(studentForm)} })`,
        `Updated student profile for ${studentForm.Name}`
      );
      showToast('Student details updated successfully!');
    } else {
      // Create
      const newStudent = {
        ...studentForm,
        id: Date.now().toString(),
        RegDate: new Date().toISOString().split('T')[0]
      };
      setStudents([...students, newStudent]);
      logMongoQuery(
        `db.students.insertOne(${JSON.stringify(newStudent)})`,
        `Inserted student: ${newStudent.Name}`
      );
      showToast('Student registered successfully!');
    }
    setIsStudentModalOpen(false);
    resetStudentForm();
  };

  const handleEditStudentClick = (student) => {
    setEditingStudentId(student.id);
    setStudentForm({
      Name: student.Name,
      Email: student.Email,
      StudentID: student.StudentID,
      Course: student.Course,
      GPA: student.GPA,
      Phone: student.Phone,
      Status: student.Status
    });
    setIsStudentModalOpen(true);
  };

  const handleDeleteStudent = (id, name) => {
    if (window.confirm(`Are you sure you want to delete student ${name}?`)) {
      setStudents(students.filter(s => s.id !== id));
      logMongoQuery(
        `db.students.deleteOne({ _id: "${id}" })`,
        `Deleted student: ${name}`
      );
      showToast('Student deleted successfully!');
    }
  };

  const resetStudentForm = () => {
    setStudentForm({ Name: '', Email: '', StudentID: '', Course: 'Computer Science', GPA: '', Phone: '', Status: 'Active' });
    setEditingStudentId(null);
  };

  // Leave Management Operations
  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    const newLeave = {
      ...leaveForm,
      id: Date.now().toString(),
      Status: 'Pending'
    };
    setLeaves([...leaves, newLeave]);
    logMongoQuery(
      `db.leaves.insertOne(${JSON.stringify(newLeave)})`,
      `Filed leave request for ${newLeave.Name}`
    );
    setIsLeaveModalOpen(false);
    setLeaveForm({ Name: '', LeaveType: 'Sick Leave', StartDate: '', EndDate: '', Reason: '' });
    showToast('Leave request submitted!');
  };

  const handleLeaveAction = (id, action) => {
    // action: 'Approved' or 'Rejected'
    const leaveItem = leaves.find(l => l.id === id);
    const updated = leaves.map(l => l.id === id ? { ...l, Status: action } : l);
    setLeaves(updated);
    logMongoQuery(
      `db.leaves.updateOne({ _id: "${id}" }, { $set: { Status: "${action}" } })`,
      `Updated leave request for ${leaveItem.Name} to: ${action}`
    );
    showToast(`Leave application ${action.toLowerCase()}!`);
  };

  // Job Tracker Operations
  const handleJobSubmit = (e) => {
    e.preventDefault();
    const newJob = {
      ...jobForm,
      id: Date.now().toString()
    };
    setJobs([...jobs, newJob]);
    logMongoQuery(
      `db.jobs.insertOne(${JSON.stringify(newJob)})`,
      `Posted job opening at ${newJob.Company} for ${newJob.Role}`
    );
    setIsJobModalOpen(false);
    setJobForm({ Company: '', Role: '', Package: '', Location: '', Stage: 'Applied', ApplicantName: '' });
    showToast('Job application tracked!');
  };

  const updateJobStage = (id, newStage) => {
    const jobItem = jobs.find(j => j.id === id);
    const updated = jobs.map(j => j.id === id ? { ...j, Stage: newStage } : j);
    setJobs(updated);
    logMongoQuery(
      `db.jobs.updateOne({ _id: "${id}" }, { $set: { Stage: "${newStage}" } })`,
      `Moved job applicant ${jobItem.ApplicantName} to stage: ${newStage}`
    );
    showToast(`Applicant stage updated to ${newStage}`);
  };

  // Utility Complaints Operations
  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    const newComplaint = {
      ...complaintForm,
      id: Date.now().toString(),
      Status: 'Submitted',
      CreatedAt: new Date().toISOString().split('T')[0],
      Resolution: ''
    };
    setComplaints([...complaints, newComplaint]);
    logMongoQuery(
      `db.complaints.insertOne(${JSON.stringify(newComplaint)})`,
      `Logged campus complaint: ${newComplaint.Title}`
    );
    setIsComplaintModalOpen(false);
    setComplaintForm({ Title: '', Category: 'Pipeline Leak', Urgency: 'High', Description: '' });
    showToast('Complaint registered successfully!');
  };

  const handleResolveComplaint = (id, notes) => {
    const complaintItem = complaints.find(c => c.id === id);
    const updated = complaints.map(c => c.id === id ? { ...c, Status: 'Resolved', Resolution: notes || 'Resolved by Administrator' } : c);
    setComplaints(updated);
    logMongoQuery(
      `db.complaints.updateOne({ _id: "${id}" }, { $set: { Status: "Resolved", Resolution: "${notes || 'Resolved by Administrator'}" } })`,
      `Resolved complaint "${complaintItem.Title}"`
    );
    showToast('Complaint status updated to Resolved!');
  };

  const handleComplaintStatusChange = (id, status) => {
    const updated = complaints.map(c => c.id === id ? { ...c, Status: status } : c);
    setComplaints(updated);
    logMongoQuery(
      `db.complaints.updateOne({ _id: "${id}" }, { $set: { Status: "${status}" } })`,
      `Set complaint state to: ${status}`
    );
    showToast(`Complaint status set to: ${status}`);
  };

  // MongoDB Interactive Shell Submit
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const cmd = terminalInput.trim();
    if (!cmd) return;

    let lines = [...terminalLines, { type: 'cmd', text: cmd }];
    const cleanCmd = cmd.replace(/\s+/g, '');

    if (cleanCmd.toLowerCase() === 'clear') {
      setTerminalLines([]);
      setTerminalInput('');
      return;
    }

    if (cleanCmd === 'db.help()') {
      lines.push({ 
        type: 'system', 
        text: `MongoDB CRUD Simulation Shell. Available operations:
  db.students.find()                    - Query all student records
  db.students.find({course:"CS"})       - Query CS students
  db.students.count()                   - Return number of registered students
  db.leaves.find()                      - Show leave management dataset
  db.jobs.find()                        - Show placements/job tracking data
  db.complaints.find()                  - Show registered complaints
  db.complaints.find({urgency:"High"})  - Search for High urgency issues
  clear                                 - Flush console logs` 
      });
    } else if (cleanCmd === 'db.students.find()') {
      lines.push({ type: 'result', text: JSON.stringify(students, null, 2) });
    } else if (cleanCmd.startsWith('db.students.find(')) {
      const match = cleanCmd.match(/db\.students\.find\(\{course:"([^"]+)"\}\)/);
      if (match) {
        const queryVal = match[1];
        const res = students.filter(s => s.Course.toLowerCase().includes(queryVal.toLowerCase()));
        lines.push({ type: 'result', text: JSON.stringify(res, null, 2) });
      } else {
        lines.push({ type: 'result', text: JSON.stringify(students, null, 2) });
      }
    } else if (cleanCmd === 'db.students.count()') {
      lines.push({ type: 'result', text: `count: ${students.length}` });
    } else if (cleanCmd === 'db.leaves.find()') {
      lines.push({ type: 'result', text: JSON.stringify(leaves, null, 2) });
    } else if (cleanCmd === 'db.jobs.find()') {
      lines.push({ type: 'result', text: JSON.stringify(jobs, null, 2) });
    } else if (cleanCmd === 'db.complaints.find()') {
      lines.push({ type: 'result', text: JSON.stringify(complaints, null, 2) });
    } else if (cleanCmd.startsWith('db.complaints.find(')) {
      const match = cleanCmd.match(/db\.complaints\.find\(\{urgency:"([^"]+)"\}\)/);
      if (match) {
        const val = match[1];
        const res = complaints.filter(c => c.Urgency.toLowerCase() === val.toLowerCase());
        lines.push({ type: 'result', text: JSON.stringify(res, null, 2) });
      } else {
        lines.push({ type: 'result', text: JSON.stringify(complaints, null, 2) });
      }
    } else {
      lines.push({ type: 'error', text: `SyntaxError: Command '${cmd}' is not valid in this simulation. Use 'db.help()'` });
    }

    setTerminalLines(lines);
    setTerminalInput('');
  };

  // Copy helper for docs
  const handleCopyCmd = (cmdText) => {
    navigator.clipboard.writeText(cmdText);
    showToast(`Copied Git command: ${cmdText}`);
  };

  // Get active dashboard metrics
  const getMetrics = () => {
    return {
      studentsCount: students.length,
      activeStudents: students.filter(s => s.Status === 'Active').length,
      pendingLeaves: leaves.filter(l => l.Status === 'Pending').length,
      jobsCount: jobs.length,
      hiredPlacements: jobs.filter(j => j.Stage === 'Offered').length,
      activeComplaints: complaints.filter(c => c.Status !== 'Resolved').length
    };
  };

  const metrics = getMetrics();

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMsg && <div className="toast-msg">{toastMsg}</div>}

      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <GraduationCap size={28} />
          <span>MIT CRM Portal</span>
        </div>

        <nav className="sidebar-menu">
          <button 
            className={`sidebar-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Sparkles size={18} />
            Dashboard
          </button>
          
          <button 
            className={`sidebar-item ${activeTab === 'students' ? 'active' : ''}`}
            onClick={() => setActiveTab('students')}
          >
            <GraduationCap size={18} />
            Student Portal
          </button>

          <button 
            className={`sidebar-item ${activeTab === 'leaves' ? 'active' : ''}`}
            onClick={() => setActiveTab('leaves')}
          >
            <FileText size={18} />
            Leaves Panel
          </button>

          <button 
            className={`sidebar-item ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            <Briefcase size={18} />
            Placement Board
          </button>

          <button 
            className={`sidebar-item ${activeTab === 'complaints' ? 'active' : ''}`}
            onClick={() => setActiveTab('complaints')}
          >
            <AlertTriangle size={18} />
            Utility Complaints
          </button>

          <button 
            className={`sidebar-item ${activeTab === 'mongodb' ? 'active' : ''}`}
            onClick={() => setActiveTab('mongodb')}
          >
            <Database size={18} />
            MongoDB CRUD Shell
          </button>

          <button 
            className={`sidebar-item ${activeTab === 'docs' ? 'active' : ''}`}
            onClick={() => setActiveTab('docs')}
          >
            <Info size={18} />
            Developer Hub
          </button>
        </nav>

        <div className="sidebar-footer">
          <div>MIT Licensed Application</div>
          <div>React SPA Sandbox</div>
          <div>Local DB: localStorage</div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="main-content">
        
        {/* Tab 1: Dashboard Overview */}
        {activeTab === 'dashboard' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <div className="header-title">
                <h1>Campus Control Dashboard</h1>
                <p>Real-time analytics and management system console</p>
              </div>
              <div className="header-stats">
                <span className="badge badge-success">DB connected</span>
                <span className="badge badge-info">MIT Sandbox</span>
              </div>
            </header>

            {/* KPI Metrics */}
            <div className="dashboard-grid">
              <div className="glass-panel kpi-card">
                <div className="kpi-info">
                  <h3>Total Students</h3>
                  <div className="value">{metrics.studentsCount}</div>
                </div>
                <div className="kpi-icon primary">
                  <GraduationCap size={24} />
                </div>
              </div>

              <div className="glass-panel kpi-card">
                <div className="kpi-info">
                  <h3>Pending Leaves</h3>
                  <div className="value">{metrics.pendingLeaves}</div>
                </div>
                <div className="kpi-icon secondary">
                  <FileText size={24} />
                </div>
              </div>

              <div className="glass-panel kpi-card">
                <div className="kpi-info">
                  <h3>Placement Roles</h3>
                  <div className="value">{metrics.jobsCount}</div>
                </div>
                <div className="kpi-icon cyan">
                  <Briefcase size={24} />
                </div>
              </div>

              <div className="glass-panel kpi-card">
                <div className="kpi-info">
                  <h3>Active Complaints</h3>
                  <div className="value">{metrics.activeComplaints}</div>
                </div>
                <div className="kpi-icon success">
                  <AlertTriangle size={24} />
                </div>
              </div>
            </div>

            {/* Core Action Board and Quick Summaries */}
            <div className="dashboard-sections">
              
              {/* Left Side: Recent Students & Shortcuts */}
              <div className="glass-panel dashboard-list-card">
                <h3>Registered Students</h3>
                <div className="dashboard-list-items">
                  {students.slice(0, 3).map(student => (
                    <div key={student.id} className="dashboard-list-item">
                      <div className="item-main">
                        <div className="item-avatar">
                          {student.Name.charAt(0)}
                        </div>
                        <div className="item-details">
                          <span className="item-title">{student.Name}</span>
                          <span className="item-subtitle">{student.Course} • ID: {student.StudentID}</span>
                        </div>
                      </div>
                      <span className={`badge ${student.Status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                        {student.Status}
                      </span>
                    </div>
                  ))}
                </div>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setActiveTab('students')}
                  style={{ marginTop: '8px', alignSelf: 'flex-start' }}
                >
                  Manage All Students <ArrowRight size={16} />
                </button>
              </div>

              {/* Right Side: Quick Action Panel */}
              <div className="glass-panel dashboard-list-card" style={{ justifyContent: 'space-between' }}>
                <div>
                  <h3>Quick Admin Actions</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>
                    Trigger student entries, apply leave permissions, file pipeline alerts or verify database triggers instantly.
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
                    <button className="btn btn-primary" onClick={() => { setIsStudentModalOpen(true); resetStudentForm(); }}>
                      <Plus size={16} /> Add Student Record
                    </button>
                    <button className="btn btn-secondary" onClick={() => setIsLeaveModalOpen(true)}>
                      <FileSpreadsheet size={16} /> Apply Student Leave
                    </button>
                    <button className="btn btn-secondary" onClick={() => setIsComplaintModalOpen(true)}>
                      <AlertTriangle size={16} /> File Campus Complaint
                    </button>
                  </div>
                </div>
                
                {/* Visual MongoDB CRUD Link */}
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-cyan)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }} onClick={() => setActiveTab('mongodb')}>
                    <TerminalIcon size={16} /> Open MongoDB Shell Console <ArrowRight size={14} />
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Student Registration Portal */}
        {activeTab === 'students' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <div className="header-title">
                <h1>Student Registration Portal</h1>
                <p>Register, update, and search central student records database</p>
              </div>
              <button className="btn btn-primary" onClick={() => { setIsStudentModalOpen(true); resetStudentForm(); }}>
                <Plus size={16} /> Add Student
              </button>
            </header>

            {/* Filter Bar */}
            <div className="glass-panel" style={{ padding: '16px', display: 'flex', gap: '16px', marginBottom: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Search students by name, ID, or email..." 
                  style={{ paddingLeft: '40px' }}
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                />
              </div>

              <div>
                <select 
                  className="form-control"
                  value={courseFilter}
                  onChange={(e) => setCourseFilter(e.target.value)}
                  style={{ minWidth: '180px' }}
                >
                  <option value="All">All Courses</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                </select>
              </div>
            </div>

            {/* Students Table */}
            <div className="table-container glass-panel">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Student Details</th>
                    <th>Student ID</th>
                    <th>Course</th>
                    <th>GPA</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Reg Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students
                    .filter(s => {
                      const matchesSearch = s.Name.toLowerCase().includes(studentSearch.toLowerCase()) || 
                                            s.StudentID.toLowerCase().includes(studentSearch.toLowerCase()) ||
                                            s.Email.toLowerCase().includes(studentSearch.toLowerCase());
                      const matchesCourse = courseFilter === 'All' || s.Course === courseFilter;
                      return matchesSearch && matchesCourse;
                    })
                    .map(student => (
                      <tr key={student.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div className="item-avatar">{student.Name.charAt(0)}</div>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span style={{ fontWeight: 600 }}>{student.Name}</span>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{student.Email}</span>
                            </div>
                          </div>
                        </td>
                        <td><code style={{ fontSize: '0.8rem' }}>{student.StudentID}</code></td>
                        <td>{student.Course}</td>
                        <td>
                          <span style={{ fontWeight: 600, color: Number(student.GPA) >= 3.5 ? 'var(--accent-cyan)' : 'var(--text-main)' }}>
                            {student.GPA}
                          </span>
                        </td>
                        <td>{student.Phone}</td>
                        <td>
                          <span className={`badge ${student.Status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                            {student.Status}
                          </span>
                        </td>
                        <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{student.RegDate}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="kanban-card-btn" onClick={() => handleEditStudentClick(student)}>
                              <Edit size={14} />
                            </button>
                            <button className="kanban-card-btn" style={{ color: 'var(--accent-rose)' }} onClick={() => handleDeleteStudent(student.id, student.Name)}>
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  {students.length === 0 && (
                    <tr>
                      <td colSpan="8">
                        <div className="empty-state">
                          <GraduationCap size={48} />
                          <h3>No Students Registered</h3>
                          <p>Click the "Add Student" button to insert records into MongoDB.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Leave Management System */}
        {activeTab === 'leaves' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <div className="header-title">
                <h1>Leave Management Board</h1>
                <p>Review leave requests, approve employee or student applications</p>
              </div>
              <button className="btn btn-primary" onClick={() => setIsLeaveModalOpen(true)}>
                <Plus size={16} /> Apply Leave
              </button>
            </header>

            <div className="docs-grid" style={{ gridTemplateColumns: '1.3fr 0.7fr' }}>
              {/* Leaves Requests Panel */}
              <div className="glass-panel" style={{ padding: '24px' }}>
                <h3 style={{ marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>Pending Applications</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {leaves.filter(l => l.Status === 'Pending').map(leave => (
                    <div key={leave.id} className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', borderLeft: '3px solid var(--warning)' }}>
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                          <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{leave.Name}</span>
                          <span className="badge badge-warning">{leave.LeaveType}</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>
                          <strong>Reason:</strong> {leave.Reason}
                        </p>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} /> {leave.StartDate} to {leave.EndDate}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button className="btn btn-success" onClick={() => handleLeaveAction(leave.id, 'Approved')}>
                          <Check size={14} /> Approve
                        </button>
                        <button className="btn btn-danger" onClick={() => handleLeaveAction(leave.id, 'Rejected')}>
                          <X size={14} /> Reject
                        </button>
                      </div>
                    </div>
                  ))}
                  {leaves.filter(l => l.Status === 'Pending').length === 0 && (
                    <div className="empty-state">
                      <CheckCircle size={40} style={{ color: 'var(--success)', opacity: 0.8 }} />
                      <h3>No Pending Requests</h3>
                      <p>All applications have been successfully resolved.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* History Table */}
              <div className="glass-panel" style={{ padding: '24px' }}>
                <h3 style={{ marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>Activity History</h3>
                <div className="table-container" style={{ border: 'none' }}>
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Requester</th>
                        <th>Type</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaves.filter(l => l.Status !== 'Pending').map(leave => (
                        <tr key={leave.id}>
                          <td>
                            <div style={{ fontWeight: 500 }}>{leave.Name}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{leave.StartDate}</div>
                          </td>
                          <td style={{ fontSize: '0.8rem' }}>{leave.LeaveType}</td>
                          <td>
                            <span className={`badge ${leave.Status === 'Approved' ? 'badge-success' : 'badge-danger'}`}>
                              {leave.Status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Placement Board (Job Application Tracker) */}
        {activeTab === 'jobs' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <div className="header-title">
                <h1>Job Application Tracker</h1>
                <p>Track recruitment pipeline and placement offers for campus students</p>
              </div>
              <button className="btn btn-primary" onClick={() => setIsJobModalOpen(true)}>
                <Plus size={16} /> Track Job
              </button>
            </header>

            {/* Kanban Columns */}
            <div className="kanban-board">
              {['Applied', 'Tech Round', 'Interviewing', 'Offered', 'Rejected'].map(stage => {
                const stageJobs = jobs.filter(j => j.Stage === stage);
                return (
                  <div key={stage} className="kanban-column">
                    <div className="kanban-column-header">
                      <div className="kanban-column-title">
                        <span>{stage}</span>
                      </div>
                      <span className="kanban-column-count">{stageJobs.length}</span>
                    </div>

                    {stageJobs.map(job => (
                      <div key={job.id} className="kanban-card">
                        <div className="kanban-card-title">{job.Role}</div>
                        <div className="kanban-card-subtitle">{job.Company} • {job.Location}</div>
                        
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-main)', marginTop: '8px' }}>
                          Candidate: <strong>{job.ApplicantName}</strong>
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', marginTop: '2px' }}>
                          Package: {job.Package}
                        </div>

                        <div className="kanban-card-footer">
                          <span>Actions</span>
                          <div className="kanban-card-actions">
                            {stage !== 'Applied' && (
                              <button 
                                className="kanban-card-btn" 
                                title="Move Back"
                                onClick={() => {
                                  const stages = ['Applied', 'Tech Round', 'Interviewing', 'Offered', 'Rejected'];
                                  const prevIdx = stages.indexOf(stage) - 1;
                                  if (prevIdx >= 0) updateJobStage(job.id, stages[prevIdx]);
                                }}
                              >
                                &larr;
                              </button>
                            )}
                            {stage !== 'Offered' && stage !== 'Rejected' && (
                              <button 
                                className="kanban-card-btn" 
                                title="Advance"
                                onClick={() => {
                                  const stages = ['Applied', 'Tech Round', 'Interviewing', 'Offered', 'Rejected'];
                                  const nextIdx = stages.indexOf(stage) + 1;
                                  if (nextIdx < stages.length) updateJobStage(job.id, stages[nextIdx]);
                                }}
                              >
                                &rarr;
                              </button>
                            )}
                            {(stage === 'Interviewing' || stage === 'Tech Round') && (
                              <button 
                                className="kanban-card-btn" 
                                style={{ color: 'var(--accent-rose)' }}
                                title="Mark Rejected"
                                onClick={() => updateJobStage(job.id, 'Rejected')}
                              >
                                <X size={10} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {stageJobs.length === 0 && (
                      <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(255,255,255,0.03)', borderRadius: '8px', minHeight: '100px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Empty stage</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 5: Campus Utility Complaints */}
        {activeTab === 'complaints' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <div className="header-title">
                <h1>Campus Utility Complaints</h1>
                <p>Lodge safety, electrical, gas pipeline, and physical maintenance alerts</p>
              </div>
              <button className="btn btn-primary" onClick={() => setIsComplaintModalOpen(true)}>
                <Plus size={16} /> Log Complaint
              </button>
            </header>

            <div className="table-container glass-panel">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Title & Description</th>
                    <th>Category</th>
                    <th>Urgency</th>
                    <th>Status</th>
                    <th>Logged Date</th>
                    <th>Resolution Summary</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map(item => (
                    <tr key={item.id}>
                      <td style={{ maxWidth: '300px', textAlign: 'left' }}>
                        <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>{item.Title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.Description}</div>
                      </td>
                      <td><span style={{ fontSize: '0.85rem' }}>{item.Category}</span></td>
                      <td>
                        <span className={`badge ${item.Urgency === 'High' ? 'badge-danger' : item.Urgency === 'Medium' ? 'badge-warning' : 'badge-info'}`}>
                          {item.Urgency}
                        </span>
                      </td>
                      <td>
                        <select 
                          className="form-control" 
                          value={item.Status} 
                          onChange={(e) => handleComplaintStatusChange(item.id, e.target.value)}
                          disabled={item.Status === 'Resolved'}
                          style={{ padding: '4px 8px', fontSize: '0.8rem', minWidth: '110px', height: 'auto', background: 'rgba(255, 255, 255, 0.03)' }}
                        >
                          <option value="Submitted">Submitted</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.CreatedAt}</td>
                      <td>
                        {item.Status === 'Resolved' ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)', fontSize: '0.85rem' }}>
                            <CheckCircle size={14} /> {item.Resolution}
                          </div>
                        ) : (
                          <span style={{ fontStyle: 'italic', fontSize: '0.8rem', color: 'var(--text-dim)' }}>Awaiting resolution</span>
                        )}
                      </td>
                      <td>
                        {item.Status !== 'Resolved' && (
                          <button 
                            className="btn btn-success" 
                            style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                            onClick={() => {
                              const notes = prompt("Enter resolution notes:", "Completed maintenance and checked for compliance.");
                              if (notes !== null) {
                                handleResolveComplaint(item.id, notes);
                              }
                            }}
                          >
                            Resolve
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {complaints.length === 0 && (
                    <tr>
                      <td colSpan="7">
                        <div className="empty-state">
                          <AlertTriangle size={48} />
                          <h3>No Active Complaints</h3>
                          <p>All pipeline and utility networks are operating at normal limits.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 6: MongoDB Simulation Console */}
        {activeTab === 'mongodb' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <div className="header-title">
                <h1>MongoDB CRUD Console</h1>
                <p>Live MongoDB shell emulator and collections data visualization</p>
              </div>
            </header>

            <div className="terminal-container">
              <div className="terminal-header">
                <div className="terminal-buttons">
                  <div className="terminal-button red"></div>
                  <div className="terminal-button yellow"></div>
                  <div className="terminal-button green"></div>
                </div>
                <div className="terminal-title">mongodb-shell@localhost:27017</div>
                <div style={{ width: '50px' }}></div>
              </div>

              <div className="terminal-body-wrapper">
                {/* Left Drawer: Collection JSON Explorer */}
                <div className="terminal-db-viewer">
                  <div className="db-viewer-title">
                    <Database size={16} /> Collections (JSON)
                  </div>
                  
                  {/* Students Collection */}
                  <div className="collection-item">
                    <div 
                      className="collection-item-header"
                      onClick={() => setExpandedCollection(expandedCollection === 'students' ? null : 'students')}
                    >
                      <span>db.students</span>
                      <span className="collection-item-count">{students.length}</span>
                    </div>
                    {expandedCollection === 'students' && (
                      <pre className="collection-item-body">
                        {JSON.stringify(students, null, 2)}
                      </pre>
                    )}
                  </div>

                  {/* Leaves Collection */}
                  <div className="collection-item">
                    <div 
                      className="collection-item-header"
                      onClick={() => setExpandedCollection(expandedCollection === 'leaves' ? null : 'leaves')}
                    >
                      <span>db.leaves</span>
                      <span className="collection-item-count">{leaves.length}</span>
                    </div>
                    {expandedCollection === 'leaves' && (
                      <pre className="collection-item-body">
                        {JSON.stringify(leaves, null, 2)}
                      </pre>
                    )}
                  </div>

                  {/* Jobs Collection */}
                  <div className="collection-item">
                    <div 
                      className="collection-item-header"
                      onClick={() => setExpandedCollection(expandedCollection === 'jobs' ? null : 'jobs')}
                    >
                      <span>db.jobs</span>
                      <span className="collection-item-count">{jobs.length}</span>
                    </div>
                    {expandedCollection === 'jobs' && (
                      <pre className="collection-item-body">
                        {JSON.stringify(jobs, null, 2)}
                      </pre>
                    )}
                  </div>

                  {/* Complaints Collection */}
                  <div className="collection-item">
                    <div 
                      className="collection-item-header"
                      onClick={() => setExpandedCollection(expandedCollection === 'complaints' ? null : 'complaints')}
                    >
                      <span>db.complaints</span>
                      <span className="collection-item-count">{complaints.length}</span>
                    </div>
                    {expandedCollection === 'complaints' && (
                      <pre className="collection-item-body">
                        {JSON.stringify(complaints, null, 2)}
                      </pre>
                    )}
                  </div>
                </div>

                {/* Right Panel: Shell Interface */}
                <div className="terminal-shell">
                  <div className="terminal-output">
                    {terminalLines.map((line, index) => (
                      <div key={index} className="terminal-line">
                        {line.type === 'cmd' && (
                          <div>
                            <span className="terminal-prompt">campus_crm &gt;</span>
                            <span>{line.text}</span>
                          </div>
                        )}
                        {line.type === 'system' && (
                          <div className="terminal-system-msg" style={{ whiteSpace: 'pre-wrap' }}>
                            {line.text}
                          </div>
                        )}
                        {line.type === 'result' && (
                          <pre style={{ color: '#10b981', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
                            {line.text}
                          </pre>
                        )}
                        {line.type === 'error' && (
                          <div style={{ color: '#ef4444' }}>
                            {line.text}
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {/* Live Query Logger Section */}
                    <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                        Live Application Driver Queries:
                      </span>
                      {dbLogs.slice(0, 3).map(log => (
                        <div key={log.id} className="terminal-log-entry" style={{ fontSize: '0.75rem', marginBottom: '4px' }}>
                          <span style={{ color: 'var(--text-dim)' }}>[{log.time}] </span>
                          <span className="terminal-log-query">{log.query}</span>
                          <span style={{ color: 'var(--text-dim)' }}> // {log.result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleTerminalSubmit} className="terminal-input-line">
                    <span className="terminal-prompt">campus_crm &gt;</span>
                    <input 
                      type="text" 
                      className="terminal-shell-input"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="db.students.find() or db.help()"
                      autoFocus
                    />
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 7: Developer Docs & Hub */}
        {activeTab === 'docs' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <div className="header-title">
                <h1>Developer Documentation Hub</h1>
                <p>Licenses, software ecosystem architecture, and Git branching guidelines</p>
              </div>
            </header>

            <div className="docs-grid">
              {/* Column 1: MIT and MERN details */}
              <div className="docs-section">
                
                {/* MIT license detail */}
                <div className="glass-panel doc-block">
                  <h3>
                    <Info size={20} style={{ color: 'var(--accent-cyan)' }} />
                    MIT License Overview
                  </h3>
                  <p>
                    The MIT License is one of the most popular, simple, and permissive open-source licenses available.
                    It enables users to utilize the code for almost any purpose, with minimal restriction.
                  </p>
                  
                  <div className="lic-badge-container">
                    <span className="lic-badge highlight">Commercial Use Allowed</span>
                    <span className="lic-badge highlight">Modification Allowed</span>
                    <span className="lic-badge highlight">Distribution Allowed</span>
                    <span className="lic-badge highlight">Sublicensing Allowed</span>
                    <span className="lic-badge">Liability Disclaimed</span>
                  </div>

                  <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', borderLeft: '3px solid var(--accent-cyan)', fontSize: '0.85rem' }}>
                    <strong>License Obligation:</strong> You must retain the original copyright notice and permission license text in all substantial copies or portions of the software.
                  </div>
                </div>

                {/* MERN/MEAN stack info */}
                <div className="glass-panel doc-block">
                  <h3>
                    <Database size={20} style={{ color: 'var(--secondary)' }} />
                    MERN/MEAN Javascript Ecosystem
                  </h3>
                  <p>
                    <strong>Yes, MIT licensed technologies are core to JavaScript stacks.</strong> 
                    Modern web frameworks depend heavily on MIT licenses to assure enterprise compliance and speed.
                  </p>
                  
                  <ul style={{ paddingLeft: '8px' }}>
                    <li style={{ color: 'var(--text-main)' }}>
                      <Check size={16} style={{ color: 'var(--success)' }} />
                      <strong>Node.js &amp; Express:</strong> Entirely open source under MIT/permissive licenses, powering standard backend routes.
                    </li>
                    <li style={{ color: 'var(--text-main)' }}>
                      <Check size={16} style={{ color: 'var(--success)' }} />
                      <strong>React / Angular:</strong> React (formerly BSD) changed to MIT in 2017. Angular is fully MIT licensed.
                    </li>
                    <li style={{ color: 'var(--text-main)' }}>
                      <Check size={16} style={{ color: 'var(--success)' }} />
                      <strong>MongoDB Driver:</strong> The core MongoDB community database engine is under SSPL, but JS client drivers are MIT licensed.
                    </li>
                  </ul>
                </div>

              </div>

              {/* Column 2: GIT commands and Visual Git workflow */}
              <div className="docs-section">
                
                {/* Git command copy section */}
                <div className="glass-panel doc-block">
                  <h3>
                    <GitBranch size={20} style={{ color: 'var(--primary)' }} />
                    Essential Git Sequence
                  </h3>
                  <p style={{ fontSize: '0.85rem' }}>
                    Follow this exact workflow to push your campus project to an online Git repository (GitHub/GitLab):
                  </p>

                  <div className="git-commands-list">
                    {[
                      { cmd: 'git init', desc: 'Initialize local Git repository' },
                      { cmd: 'git add .', desc: 'Stage all files for tracking' },
                      { cmd: 'git commit -m "Initial Commit"', desc: 'Commit staged changes locally' },
                      { cmd: 'git branch -M main', desc: 'Rename default branch to main' },
                      { cmd: 'git remote add origin https://github.com/user/StudentReg.git', desc: 'Link remote repository URL' },
                      { cmd: 'git push -u origin main', desc: 'Push commits to remote master' }
                    ].map((item, idx) => (
                      <div key={idx} className="git-command-item">
                        <div className="git-cmd-content">
                          <span className="git-cmd-desc">{item.desc}</span>
                          <span className="git-cmd-text">{item.cmd}</span>
                        </div>
                        <button 
                          className="kanban-card-btn"
                          onClick={() => handleCopyCmd(item.cmd)}
                          title="Copy Command"
                        >
                          <Clipboard size={14} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Branching Visualization */}
                  <div style={{ marginTop: '24px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      Live Repository Tree Layout:
                    </span>
                    <div className="git-visualizer">
                      <div className="git-line"></div>
                      <div className="git-node main active" style={{ left: '20%' }}>
                        <span className="git-node-label">Init</span>
                        <span className="git-node-desc">commit 1</span>
                      </div>
                      <div className="git-node main active" style={{ left: '50%' }}>
                        <span className="git-node-label">Added CRM</span>
                        <span className="git-node-desc">commit 2</span>
                      </div>
                      <div className="git-node origin" style={{ left: '80%' }}>
                        <span className="git-node-label">origin/main</span>
                        <span className="git-node-desc">remote push</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>
        )}

      </main>

      {/* ================= MODAL DIALOGS ================= */}

      {/* 1. Student Add/Edit Modal */}
      {isStudentModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingStudentId ? 'Update Student Record' : 'Register New Student'}</h2>
              <button className="modal-close" onClick={() => setIsStudentModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleStudentSubmit}>
              <div className="form-group">
                <label>Student Full Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={studentForm.Name}
                  onChange={(e) => setStudentForm({...studentForm, Name: e.target.value})}
                  placeholder="e.g. Karthik Raja"
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    required
                    value={studentForm.Email}
                    onChange={(e) => setStudentForm({...studentForm, Email: e.target.value})}
                    placeholder="name@university.edu"
                  />
                </div>
                <div className="form-group">
                  <label>Student ID Code</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    required
                    value={studentForm.StudentID}
                    onChange={(e) => setStudentForm({...studentForm, StudentID: e.target.value})}
                    placeholder="e.g. MIT-2026-081"
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Selected Course</label>
                  <select 
                    className="form-control"
                    value={studentForm.Course}
                    onChange={(e) => setStudentForm({...studentForm, Course: e.target.value})}
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                    <option value="Electrical Engineering">Electrical Engineering</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Current Cumulative GPA</label>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0"
                    max="4"
                    className="form-control" 
                    required
                    value={studentForm.GPA}
                    onChange={(e) => setStudentForm({...studentForm, GPA: e.target.value})}
                    placeholder="e.g. 3.85"
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Contact Phone Number</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    required
                    value={studentForm.Phone}
                    onChange={(e) => setStudentForm({...studentForm, Phone: e.target.value})}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="form-group">
                  <label>Portal Account Status</label>
                  <select 
                    className="form-control"
                    value={studentForm.Status}
                    onChange={(e) => setStudentForm({...studentForm, Status: e.target.value})}
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsStudentModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingStudentId ? 'Save Changes' : 'Register Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Leave Application Modal */}
      {isLeaveModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Apply For Leave</h2>
              <button className="modal-close" onClick={() => setIsLeaveModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleLeaveSubmit}>
              <div className="form-group">
                <label>Applicant Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={leaveForm.Name}
                  onChange={(e) => setLeaveForm({...leaveForm, Name: e.target.value})}
                  placeholder="Employee or Student Name"
                />
              </div>

              <div className="form-group">
                <label>Leave Category</label>
                <select 
                  className="form-control"
                  value={leaveForm.LeaveType}
                  onChange={(e) => setLeaveForm({...leaveForm, LeaveType: e.target.value})}
                >
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Vacation Leave">Vacation Leave</option>
                </select>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Start Date</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    required
                    value={leaveForm.StartDate}
                    onChange={(e) => setLeaveForm({...leaveForm, StartDate: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    required
                    value={leaveForm.EndDate}
                    onChange={(e) => setLeaveForm({...leaveForm, EndDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Reason Description</label>
                <textarea 
                  className="form-control" 
                  required
                  value={leaveForm.Reason}
                  onChange={(e) => setLeaveForm({...leaveForm, Reason: e.target.value})}
                  placeholder="Detail the reason for requesting time off..."
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsLeaveModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Add Job Track Modal */}
      {isJobModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Track Job Recruitment</h2>
              <button className="modal-close" onClick={() => setIsJobModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleJobSubmit}>
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Company Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    required
                    value={jobForm.Company}
                    onChange={(e) => setJobForm({...jobForm, Company: e.target.value})}
                    placeholder="e.g. Google, Apple"
                  />
                </div>
                <div className="form-group">
                  <label>Job Designation Role</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    required
                    value={jobForm.Role}
                    onChange={(e) => setJobForm({...jobForm, Role: e.target.value})}
                    placeholder="e.g. Software Developer"
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Annual CTC Package</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    required
                    value={jobForm.Package}
                    onChange={(e) => setJobForm({...jobForm, Package: e.target.value})}
                    placeholder="e.g. $120,000 or ₹12 LPA"
                  />
                </div>
                <div className="form-group">
                  <label>Job Location</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    required
                    value={jobForm.Location}
                    onChange={(e) => setJobForm({...jobForm, Location: e.target.value})}
                    placeholder="e.g. Remote, Bangalore"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Applicant Student Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={jobForm.ApplicantName}
                  onChange={(e) => setJobForm({...jobForm, ApplicantName: e.target.value})}
                  placeholder="Select student candidate name"
                />
              </div>

              <div className="form-group">
                <label>Initial Status Column</label>
                <select 
                  className="form-control"
                  value={jobForm.Stage}
                  onChange={(e) => setJobForm({...jobForm, Stage: e.target.value})}
                >
                  <option value="Applied">Applied</option>
                  <option value="Tech Round">Tech Round</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offered">Offered</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsJobModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Track Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Log Complaint Modal */}
      {isComplaintModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Register Utility Complaint</h2>
              <button className="modal-close" onClick={() => setIsComplaintModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleComplaintSubmit}>
              <div className="form-group">
                <label>Complaint Title</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={complaintForm.Title}
                  onChange={(e) => setComplaintForm({...complaintForm, Title: e.target.value})}
                  placeholder="e.g. Main pipeline pressure dip, Electrical spark"
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Infrastructure Category</label>
                  <select 
                    className="form-control"
                    value={complaintForm.Category}
                    onChange={(e) => setComplaintForm({...complaintForm, Category: e.target.value})}
                  >
                    <option value="Pipeline Leak">Pipeline Leak</option>
                    <option value="Electrical Outage">Electrical Outage</option>
                    <option value="Wi-Fi Outage">Wi-Fi Outage</option>
                    <option value="Hostel Repairs">Hostel Repairs</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Urgency Level</label>
                  <select 
                    className="form-control"
                    value={complaintForm.Urgency}
                    onChange={(e) => setComplaintForm({...complaintForm, Urgency: e.target.value})}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Problem Description</label>
                <textarea 
                  className="form-control" 
                  required
                  value={complaintForm.Description}
                  onChange={(e) => setComplaintForm({...complaintForm, Description: e.target.value})}
                  placeholder="Explain the specific issue and current locations..."
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsComplaintModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Log Complaint
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
