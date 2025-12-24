"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { logout } from "../store/slices/userSlice"
import { toast } from "react-toastify"
import { ClipLoader } from "react-spinners"
import "./AdminDashboard.css"

// Import icons
import {
  FaUsers,
  FaBriefcase,
  FaClipboardList,
  FaBuilding,
  FaSignOutAlt,
  FaTachometerAlt,
  FaBell,
  FaTrash,
  FaEye,
  FaSync,
  FaInbox,
  FaTimes,
  FaDownload,
} from "react-icons/fa"

const AdminDashboard = () => {
  // State for data
  const [users, setUsers] = useState([])
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState({ type: "", id: "" })

  // State for active section
  const [activeSection, setActiveSection] = useState("dashboard")

  // State for search and filters
  const [searchTerm, setSearchTerm] = useState("")
  const [userFilter, setUserFilter] = useState("all")
  const [jobFilter, setJobFilter] = useState("all")

  // State for modal
  const [showModal, setShowModal] = useState(false)
  const [modalContent, setModalContent] = useState(null)
  const [modalType, setModalType] = useState("")
  const [modalLoading, setModalLoading] = useState(false)

  // State for notifications
  const [notifications, setNotifications] = useState([
    { id: 1, type: "info", title: "Welcome Admin", message: "Welcome to the admin dashboard", read: false },
    { id: 2, type: "success", title: "New User", message: "A new user has registered", read: false },
    { id: 3, type: "warning", title: "Job Posted", message: "A new job has been posted", read: false },
  ])
  const [unreadNotifications, setUnreadNotifications] = useState(3)

  const { user, isAuthenticated } = useSelector((state) => state.user)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Admin") {
      navigate("/")
    }
  }, [isAuthenticated, user, navigate])

  const fetchData = async () => {
    setLoading(true)
    try {
      // Fetch users
      const { data: userData } = await axios.get("http://localhost:4000/api/v1/admin/users", {
        withCredentials: true,
      })
      setUsers(userData.users || [])

      // Fetch jobs
      const { data: jobData } = await axios.get("http://localhost:4000/api/v1/admin/jobs", {
        withCredentials: true,
      })
      setJobs(jobData.jobs || [])

      // Fetch applications
      try {
        const { data: applicationData } = await axios.get("http://localhost:4000/api/v1/admin/applications", {
          withCredentials: true,
        })
        setApplications(applicationData.applications || [])
      } catch (error) {
        console.log("Could not fetch applications, using empty array")
        setApplications([])
      }
    } catch (error) {
      console.error("Error fetching data:", error.response?.data?.message || error.message)
      toast.error("Failed to fetch data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Logout function
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:4000/api/v1/admin/logout",
        {},
        {
          withCredentials: true,
        },
      )
      dispatch(logout())
      toast.success("Logged out successfully.")
      navigate("/")
    } catch (error) {
      console.error("Error logging out:", error.response?.data?.message || error.message)
      toast.error("Failed to log out. Please try again.")
    }
  }

  // Delete user function
  const handleDeleteUser = async (userId) => {
    if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      return
    }

    setDeleteLoading({ type: "user", id: userId })
    try {
      await axios.delete(http://localhost:4000/api/v1/admin/user/${userId}, {
        withCredentials: true,
      })
      toast.success("User deleted successfully")
      // Update the users list
      setUsers(users.filter((user) => user._id !== userId))
    } catch (error) {
      console.error("Error deleting user:", error.response?.data?.message || error.message)
      toast.error(error.response?.data?.message || "Failed to delete user")
    } finally {
      setDeleteLoading({ type: "", id: "" })
    }
  }

  // Delete job function
  const handleDeleteJob = async (jobId) => {
    if (!confirm("Are you sure you want to delete this job? This action cannot be undone.")) {
      return
    }

    setDeleteLoading({ type: "job", id: jobId })
    try {
      await axios.delete(http://localhost:4000/api/v1/admin/job/${jobId}, {
        withCredentials: true,
      })
      toast.success("Job deleted successfully")
      // Update the jobs list
      setJobs(jobs.filter((job) => job._id !== jobId))
    } catch (error) {
      console.error("Error deleting job:", error.response?.data?.message || error.message)
      toast.error(error.response?.data?.message || "Failed to delete job")
    } finally {
      setDeleteLoading({ type: "", id: "" })
    }
  }

  // View user function
  const handleViewUser = async (userId) => {
    setShowModal(true)
    setModalType("user")
    setModalLoading(true)
    try {
      const { data } = await axios.get(http://localhost:4000/api/v1/admin/user/${userId}, {
        withCredentials: true,
      })
      setModalContent(data.user)
    } catch (error) {
      console.error("Error fetching user:", error.response?.data?.message || error.message)
      toast.error("Failed to fetch user details")
      setShowModal(false)
    } finally {
      setModalLoading(false)
    }
  }

  // View job function
  const handleViewJob = async (jobId) => {
    setShowModal(true)
    setModalType("job")
    setModalLoading(true)
    try {
      const { data } = await axios.get(http://localhost:4000/api/v1/admin/job/${jobId}, {
        withCredentials: true,
      })
      setModalContent(data.job)
    } catch (error) {
      console.error("Error fetching job:", error.response?.data?.message || error.message)
      toast.error("Failed to fetch job details")
      setShowModal(false)
    } finally {
      setModalLoading(false)
    }
  }

  // View application function
  const handleViewApplication = async (applicationId) => {
    setShowModal(true)
    setModalType("application")
    setModalLoading(true)
    try {
      const { data } = await axios.get(http://localhost:4000/api/v1/admin/application/${applicationId}, {
        withCredentials: true,
      })
      setModalContent(data.application)
    } catch (error) {
      console.error("Error fetching application:", error.response?.data?.message || error.message)
      toast.error("Failed to fetch application details")
      setShowModal(false)
    } finally {
      setModalLoading(false)
    }
  }

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  // Filter users based on search term and role filter
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = userFilter === "all" || user.role.toLowerCase() === userFilter.toLowerCase()
    return matchesSearch && matchesFilter
  })

  // Filter jobs based on search term and status filter
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    // Assuming jobs have a status field, if not, remove this condition
    const matchesFilter = jobFilter === "all" // || job.status.toLowerCase() === jobFilter.toLowerCase()
    return matchesSearch && matchesFilter
  })

  // Mark all notifications as read
  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map((notification) => ({ ...notification, read: true })))
    setUnreadNotifications(0)
  }

  // Remove a notification
  const removeNotification = (id) => {
    const updatedNotifications = notifications.filter((notification) => notification.id !== id)
    setNotifications(updatedNotifications)
    setUnreadNotifications(updatedNotifications.filter((notification) => !notification.read).length)
  }

  // Render modal content
  const renderModalContent = () => {
    if (modalLoading) {
      return (
        <div style={{ display: "flex", justifyContent: "center", padding: "30px" }}>
          <ClipLoader size={40} color="#1e89d5" />
        </div>
      )
    }

    if (!modalContent) {
      return <div>No data available</div>
    }

    switch (modalType) {
      case "user":
        return (
          <div className="modal-content">
            <h3>{modalContent.name}</h3>
            <div className="modal-info">
              <p>
                <strong>Email:</strong> {modalContent.email}
              </p>
              <p>
                <strong>Role:</strong> {modalContent.role}
              </p>
              <p>
                <strong>Phone:</strong> {modalContent.phone}
              </p>
              <p>
                <strong>Address:</strong> {modalContent.address}
              </p>
              <p>
                <strong>Joined On:</strong> {formatDate(modalContent.createdAt)}
              </p>

              {modalContent.role === "Job Seeker" && (
                <>
                  <h4>Preferred Niches</h4>
                  <ul>
                    <li>{modalContent.niches?.firstNiche || "N/A"}</li>
                    <li>{modalContent.niches?.secondNiche || "N/A"}</li>
                    <li>{modalContent.niches?.thirdNiche || "N/A"}</li>
                  </ul>

                  {modalContent.resume?.url && (
                    <div>
                      <h4>Resume</h4>
                      <a
                        href={modalContent.resume.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="modal-button"
                      >
                        <FaDownload /> View Resume
                      </a>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )

      case "job":
        return (
          <div className="modal-content">
            <h3>{modalContent.title}</h3>
            <div className="modal-info">
              <p>
                <strong>Company:</strong> {modalContent.companyName}
              </p>
              <p>
                <strong>Location:</strong> {modalContent.location}
              </p>
              <p>
                <strong>Job Type:</strong> {modalContent.jobType}
              </p>
              <p>
                <strong>Niche:</strong> {modalContent.jobNiche}
              </p>
              <p>
                <strong>Salary:</strong> {modalContent.salary}
              </p>
              <p>
                <strong>Posted On:</strong> {formatDate(modalContent.jobPostedOn)}
              </p>
              <p>
                <strong>Posted By:</strong> {modalContent.postedBy?.name || "Unknown"}
              </p>

              <h4>Introduction</h4>
              <p>{modalContent.introduction}</p>

              <h4>Responsibilities</h4>
              <p>{modalContent.responsibilities}</p>

              <h4>Qualifications</h4>
              <p>{modalContent.qualifications}</p>

              {modalContent.offers && (
                <>
                  <h4>What We Offer</h4>
                  <p>{modalContent.offers}</p>
                </>
              )}
            </div>
          </div>
        )

      case "application":
        return (
          <div className="modal-content">
            <h3>Application for {modalContent.jobInfo?.jobTitle}</h3>
            <div className="modal-info">
              <div
                className="status-badge"
                style={{
                  display: "inline-block",
                  padding: "5px 10px",
                  borderRadius: "20px",
                  color: "white",
                  backgroundColor:
                    modalContent.status === "accepted"
                      ? "#10b981"
                      : modalContent.status === "rejected"
                        ? "#ef4444"
                        : "#f59e0b",
                  marginBottom: "15px",
                }}
              >
                {modalContent.status.charAt(0).toUpperCase() + modalContent.status.slice(1)}
              </div>

              <h4>Applicant Information</h4>
              <p>
                <strong>Name:</strong> {modalContent.jobSeekerInfo?.name}
              </p>
              <p>
                <strong>Email:</strong> {modalContent.jobSeekerInfo?.email}
              </p>
              <p>
                <strong>Phone:</strong> {modalContent.jobSeekerInfo?.phone}
              </p>
              <p>
                <strong>Address:</strong> {modalContent.jobSeekerInfo?.address}
              </p>

              <h4>Employer Information</h4>
              <p>
                <strong>Name:</strong> {modalContent.employerInfo?.id?.name || "Unknown"}
              </p>
              <p>
                <strong>Email:</strong> {modalContent.employerInfo?.id?.email || "Unknown"}
              </p>

              <h4>Cover Letter</h4>
              <div
                style={{
                  backgroundColor: "#f9f9f9",
                  padding: "15px",
                  borderRadius: "5px",
                  marginBottom: "15px",
                }}
              >
                {modalContent.jobSeekerInfo?.coverLetter}
              </div>

              {modalContent.jobSeekerInfo?.resume?.url && (
                <div>
                  <h4>Resume</h4>
                  <a
                    href={modalContent.jobSeekerInfo.resume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-button"
                  >
                    <FaDownload /> View Resume
                  </a>
                </div>
              )}

              <p>
                <strong>Applied On:</strong> {formatDate(modalContent.createdAt)}
              </p>
              <p>
                <strong>Status Updated:</strong> {formatDate(modalContent.statusUpdatedAt)}
              </p>
            </div>
          </div>
        )

      default:
        return <div>No data available</div>
    }
  }

  // Render dashboard stats
  const renderDashboardStats = () => {
    const employerCount = users.filter((user) => user.role === "Employer").length
    const jobSeekerCount = users.filter((user) => user.role === "Job Seeker").length

    return (
      <div className="admin-stats">
        <div className="admin-stat-card users">
          <FaUsers className="stat-icon" />
          <h3>Total Users</h3>
          <div className="stat-value">{users.length}</div>
          <div>
            Job Seekers: {jobSeekerCount} | Employers: {employerCount}
          </div>
        </div>
        <div className="admin-stat-card jobs">
          <FaBriefcase className="stat-icon" />
          <h3>Total Jobs</h3>
          <div className="stat-value">{jobs.length}</div>
          <div>Active jobs across all categories</div>
        </div>
        <div className="admin-stat-card applications">
          <FaClipboardList className="stat-icon" />
          <h3>Applications</h3>
          <div className="stat-value">{applications.length || 0}</div>
          <div>Total job applications submitted</div>
        </div>
        <div className="admin-stat-card employers">
          <FaBuilding className="stat-icon" />
          <h3>Employers</h3>
          <div className="stat-value">{employerCount}</div>
          <div>Companies hiring on the platform</div>
        </div>
      </div>
    )
  }

  // Render recent users
  const renderRecentUsers = () => {
    // Sort users by creation date (newest first) and take the first 5
    const recentUsers = [...users].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5)

    return (
      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>Recent Users</h2>
          <div className="admin-table-actions">
            <button onClick={() => setActiveSection("users")}>View All</button>
          </div>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {recentUsers.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={badge ${user.role.toLowerCase().replace(" ", "-")}}>{user.role}</span>
                </td>
                <td>{formatDate(user.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  // Render recent jobs
  const renderRecentJobs = () => {
    // Sort jobs by creation date (newest first) and take the first 5
    const recentJobs = [...jobs].sort((a, b) => new Date(b.jobPostedOn) - new Date(a.jobPostedOn)).slice(0, 5)

    return (
      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>Recent Jobs</h2>
          <div className="admin-table-actions">
            <button onClick={() => setActiveSection("jobs")}>View All</button>
          </div>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>Posted</th>
            </tr>
          </thead>
          <tbody>
            {recentJobs.map((job) => (
              <tr key={job._id}>
                <td>{job.title}</td>
                <td>{job.companyName}</td>
                <td>{job.location}</td>
                <td>{formatDate(job.jobPostedOn)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  // Render users management
  const renderUsersManagement = () => {
    return (
      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>User Management</h2>
          <div className="admin-table-actions">
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: "6px 12px", borderRadius: "4px", border: "1px solid #d9d9d9" }}
            />
            <select
              value={userFilter}
              onChange={(e) => setUserFilter(e.target.value)}
              style={{ padding: "6px 12px", borderRadius: "4px", border: "1px solid #d9d9d9" }}
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="employer">Employer</option>
              <option value="job seeker">Job Seeker</option>
            </select>
            <button onClick={fetchData}>
              <FaSync /> Refresh
            </button>
          </div>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
             <th>Joined On</th> 
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={badge ${user.role.toLowerCase().replace(" ", "-")}}>{user.role}</span>
                  </td>
                  <td>{formatDate(user.createdAt)}</td>
                  <td className="actions">
                    <button className="view" onClick={() => handleViewUser(user._id)}>
                      <FaEye />
                    </button>
                    <button
                      className="delete"
                      onClick={() => handleDeleteUser(user._id)}
                      disabled={deleteLoading.type === "user" && deleteLoading.id === user._id}
                    >
                      {deleteLoading.type === "user" && deleteLoading.id === user._id ? "..." : <FaTrash />}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                  No users found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    )
  }

  // Render jobs management
  const renderJobsManagement = () => {
    return (
      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>Job Management</h2>
          <div className="admin-table-actions">
            <input
              type="text"
              placeholder="Search jobs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: "6px 12px", borderRadius: "4px", border: "1px solid #d9d9d9" }}
            />
            <select
              value={jobFilter}
              onChange={(e) => setJobFilter(e.target.value)}
              style={{ padding: "6px 12px", borderRadius: "4px", border: "1px solid #d9d9d9" }}
            >
              <option value="all">All Jobs</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="closed">Closed</option>
            </select>
            <button onClick={fetchData}>
              <FaSync /> Refresh
            </button>
          </div>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>Niche</th>
              <th>Posted On</th> 
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <tr key={job._id}>
                  <td>{job.title}</td>
                  <td>{job.companyName}</td>
                  <td>{job.location}</td>
                  <td>{job.jobNiche}</td>
                  <td>{formatDate(job.jobPostedOn)}</td>
                  <td className="actions">
                    <button className="view" onClick={() => handleViewJob(job._id)}>
                      <FaEye />
                    </button>
                    <button
                      className="delete"
                      onClick={() => handleDeleteJob(job._id)}
                      disabled={deleteLoading.type === "job" && deleteLoading.id === job._id}
                    >
                      {deleteLoading.type === "job" && deleteLoading.id === job._id ? "..." : <FaTrash />}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                  No jobs found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    )
  }

  // Render applications tracking
  const renderApplicationsTracking = () => {
    return (
      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>Application Tracking</h2>
          <div className="admin-table-actions">
            <button onClick={fetchData}>
              <FaSync /> Refresh
            </button>
          </div>
        </div>
        {applications && applications.length > 0 ? (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Applicant</th>
                <th>Employer</th>
                <th>Status</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application) => (
                <tr key={application._id}>
                  <td>{application.jobInfo?.jobTitle || "N/A"}</td>
                  <td>{application.jobSeekerInfo?.name || "N/A"}</td>
                  <td>{application.employerInfo?.id?.name || "N/A"}</td>
                  <td>
                    <span className={badge ${application.status || "pending"}}>
                      {application.status
                        ? application.status.charAt(0).toUpperCase() + application.status.slice(1)
                        : "Pending"}
                    </span>
                  </td>
                  <td>
                    {application.statusUpdatedAt
                      ? formatDate(application.statusUpdatedAt)
                      : formatDate(application.createdAt)}
                  </td>
                  <td className="actions">
                    <button className="view" onClick={() => handleViewApplication(application._id)}>
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="admin-empty-state">
            <FaInbox />
            <h3>No Applications Found</h3>
            <p>There are no job applications in the system yet.</p>
          </div>
        )}
      </div>
    )
  }

  // Render notifications
  const renderNotifications = () => {
    return (
      <div className="admin-table-container">
        <div className="admin-table-header">
          <h2>Notifications</h2>
          <div className="admin-table-actions">
            <button onClick={markAllNotificationsAsRead}>Mark All as Read</button>
          </div>
        </div>
        {notifications.length > 0 ? (
          <div style={{ padding: "15px" }}>
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={admin-notification ${notification.type}}
                style={{ opacity: notification.read ? 0.7 : 1 }}
              >
                <div className="admin-notification-header">
                  <h4>{notification.title}</h4>
                  <button onClick={() => removeNotification(notification.id)}>×</button>
                </div>
                <div className="admin-notification-body">{notification.message}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="admin-empty-state">
            <FaBell />
            <h3>No Notifications</h3>
            <p>You have no notifications at this time.</p>
          </div>
        )}
      </div>
    )
  }

  // Render content based on active section
  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <>
            <div className="admin-header">
              <h1>Dashboard Overview</h1>
              <div className="admin-header-actions">
                <button onClick={fetchData}>
                  <FaSync /> Refresh Data
                </button>
              </div>
            </div>
            {renderDashboardStats()}
            {renderRecentUsers()}
            {renderRecentJobs()}
          </>
        )
      case "users":
        return (
          <>
            <div className="admin-header">
              <h1>User Management</h1>
              <div className="admin-header-actions">
                <button onClick={fetchData}>
                  <FaSync /> Refresh Data
                </button>
              </div>
            </div>
            {renderUsersManagement()}
          </>
        )
      case "jobs":
        return (
          <>
            <div className="admin-header">
              <h1>Job Management</h1>
              <div className="admin-header-actions">
                <button onClick={fetchData}>
                  <FaSync /> Refresh Data
                </button>
              </div>
            </div>
            {renderJobsManagement()}
          </>
        )
      case "applications":
        return (
          <>
            <div className="admin-header">
              <h1>Application Tracking</h1>
              <div className="admin-header-actions">
                <button onClick={fetchData}>
                  <FaSync /> Refresh Data
                </button>
              </div>
            </div>
            {renderApplicationsTracking()}
          </>
        )
      case "notifications":
        return (
          <>
            <div className="admin-header">
              <h1>Notifications</h1>
              <div className="admin-header-actions">
                <button onClick={markAllNotificationsAsRead}>Mark All as Read</button>
              </div>
            </div>
            {renderNotifications()}
          </>
        )
      default:
        return null
    }
  }

  if (loading && users.length === 0) {
    return (
      <div
        className="dashboard"
        style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "70vh" }}
      >
        <ClipLoader size={60} color="#1e89d5" />
      </div>
    )
  }

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2>Admin Panel</h2>
        </div>
        <ul className="admin-sidebar-menu">
          <li>
            <a
              href="#"
              className={activeSection === "dashboard" ? "active" : ""}
              onClick={() => setActiveSection("dashboard")}
            >
              <FaTachometerAlt /> Dashboard
            </a>
          </li>
          <li>
            <a href="#" className={activeSection === "users" ? "active" : ""} onClick={() => setActiveSection("users")}>
              <FaUsers /> Users
            </a>
          </li>
          <li>
            <a href="#" className={activeSection === "jobs" ? "active" : ""} onClick={() => setActiveSection("jobs")}>
              <FaBriefcase /> Jobs
            </a>
          </li>
          <li>
            <a
              href="#"
              className={activeSection === "applications" ? "active" : ""}
              onClick={() => setActiveSection("applications")}
            >
              <FaClipboardList /> Applications
            </a>
          </li>
          <li>
            {/* <a
              href="#"
              className={activeSection === "notifications" ? "active" : ""}
              onClick={() => setActiveSection("notifications")}
            >
              <FaBell /> Notifications
              {unreadNotifications > 0 && (
                <span
                  style={{
                    background: "#ff4d4f",
                    color: "white",
                    borderRadius: "50%",
                    padding: "2px 6px",
                    fontSize: "0.7rem",
                    marginLeft: "5px",
                  }}
                >
                  {unreadNotifications}
                </span>
              )}
            </a> */}
          </li>
        </ul>
        <div className="admin-sidebar-footer">
          <button onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-main">{renderContent()}</div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {modalType === "user" ? "User Details" : modalType === "job" ? "Job Details" : "Application Details"}
              </h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">{renderModalContent()}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
