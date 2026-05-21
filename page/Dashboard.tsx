import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import { FaHeart, FaMapMarkerAlt, FaGlobeAmericas } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { updateUser, deleteUser } from "../services/authService";
import { removeToken } from "../utils/token";
import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import HelperCard, { getColor, getInitials } from "../components/HelperCard";
import type { CardUser } from "../components/HelperCard";
import HamburgerMenu from "../components/Hamburger";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  all: <FaGlobeAmericas />,
  liked: <FaHeart />,
};

function getChipIcon(filter: string): React.ReactNode {
  const key = filter.toLowerCase().trim();
  return CATEGORY_ICONS[key] ?? <FaMapMarkerAlt />;
}
function getChipLabel(filter: string): string {
  if (filter === "all") return "All";
  if (filter === "liked") return "Liked";
  return filter.charAt(0).toUpperCase() + filter.slice(1);
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<CardUser[]>([]);
  const [loading, setLoading] = useState(true);

  const [userName, setUserName] = useState(
    () => localStorage.getItem("userName") || "User",
  );

  const [likedSet, setLikedSet] = useState<Set<number>>(new Set());
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeNav, setActiveNav] = useState("Discover Helpers Near Me");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<CardUser | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<CardUser | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    fetch("https://localhost:7243/api/Dashboard/getallusers")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const name = localStorage.getItem("userName");
    console.log("STORED NAME:", name);
    setUserName(name || "User");
  }, []);

  const toggleLike = (id: number) => {
    setLikedSet((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleHideCard = (id: number) =>
    setUsers((prev) => prev.filter((u) => u.id !== id));

  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      closeDrawer();
    } catch {
      alert("Delete");
    }
  };

  const openDrawer = (user: CardUser) => {
    setSelectedUser(user);
    setEditData({ ...user });
    setEditMode(false);
    setConfirmDelete(false);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setConfirmDelete(false);
    setEditMode(false);
    setTimeout(() => setSelectedUser(null), 300);
  };

  const handleEditSave = async () => {
    if (!editData) return;
    try {
      await updateUser(
        editData.id,
        editData.name,
        editData.email,
        editData.mobile,
        editData.village ?? "",
        editData.taluka ?? "",
        editData.district ?? "",
        editData.state ?? "",
      );
      setUsers((prev) =>
        prev.map((u) => (u.id === editData.id ? editData : u)),
      );
      setSelectedUser(editData);
      setEditMode(false);
    } catch {
      alert("Update failed!");
    }
  };

  const handleLogout = () => {
    removeToken();
    localStorage.removeItem("userName");
    navigate("/");
  };

  const handleCreateUser = () => {
    navigate("/signup");
  };

  const villages = [
    ...new Set(
      users.map((u) => u.village?.toLowerCase().trim()).filter(Boolean),
    ),
  ];

  const filteredUsers = users
    .filter((u) =>
      activeFilter === "liked"
        ? likedSet.has(u.id)
        : activeFilter === "all"
          ? true
          : u.village?.toLowerCase().trim() === activeFilter,
    )
    .filter((u) =>
      searchQuery.trim() === ""
        ? true
        : u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          u.village?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          u.mobile.includes(searchQuery),
    );

  if (loading)
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Loading...</p>
      </div>
    );

  return (
    <div className="dashboard-root">
      <Sidebar
        activeNav={activeNav}
        onNavClick={setActiveNav}
        onCreateUser={handleCreateUser}
        userName={userName}
      />

      <div className="dash-main">
        <div className="map-wrapper">
          <MapView />
          <HamburgerMenu
            onCreateUser={handleCreateUser}
            onLogout={handleLogout}
          />
        </div>

        <div className="dash-body">
          <div className="filter-section">
            <div className="jobs">
              {["all", "liked", ...villages].map((f) => (
                <div
                  key={f}
                  className={`job-option ${activeFilter === f ? "active" : ""}`}
                  onClick={() => setActiveFilter(f)}
                >
                  <p>
                    <span>{getChipIcon(f)}</span>
                    {getChipLabel(f)}
                  </p>
                </div>
              ))}
            </div>
            <span className="result-count">
              <strong>{filteredUsers.length}</strong> of{" "}
              <strong>{users.length}</strong>
              <div className="candidates">Candidates</div>
            </span>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="empty-state">
              <p>No candidates found</p>
              <button
                className="filter-chip active"
                onClick={() => {
                  setActiveFilter("all");
                  setSearchQuery("");
                }}
              ></button>
            </div>
          ) : (
            <div className="cards-grid">
              {filteredUsers.map((user) => (
                <HelperCard
                  key={user.id}
                  user={user}
                  isLiked={likedSet.has(user.id)}
                  onLike={toggleLike}
                  onHide={handleHideCard}
                  onClick={openDrawer}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {drawerOpen && <div className="modal-overlay" onClick={closeDrawer} />}

      <div className={`modal-popup ${drawerOpen ? "open" : ""}`}>
        {selectedUser && (
          <>
            <div
              className="drawer-header"
              style={{ background: getColor(selectedUser.id)[0] }}
            >
              <div
                className="drawer-avatar"
                style={{
                  background: "#fff",
                  color: getColor(selectedUser.id)[1],
                  border: `2px solid ${getColor(selectedUser.id)[1]}`,
                }}
              >
                {getInitials(selectedUser.name)}
              </div>
              <div>
                <p className="drawer-name">{selectedUser.name}</p>
                {selectedUser.village && (
                  <p className="drawer-village">
                    <FaMapMarkerAlt /> {selectedUser.village}
                  </p>
                )}
              </div>
              <button className="drawer-close" onClick={closeDrawer}>
                ✕
              </button>
            </div>

            <div className="drawer-body">
              {!editMode ? (
                <>
                  <p className="drawer-section-title">Details</p>
                  <div className="drawer-details-grid">
                    {[
                      { label: "📞 Mobile", value: selectedUser.mobile },
                      { label: "✉️ Email", value: selectedUser.email },
                      { label: "🏠 Village", value: selectedUser.village },
                      { label: "🏘️ Taluka", value: selectedUser.taluka },
                      { label: "🏙️ District", value: selectedUser.district },
                      { label: "🗺️ State", value: selectedUser.state },
                      { label: "🪪 Profile ID", value: `#${selectedUser.id}` },
                    ].map(({ label, value }) => (
                      <div className="drawer-detail-box" key={label}>
                        <p className="drawer-detail-label">{label}</p>
                        <p className="drawer-detail-value">{value || "—"}</p>
                      </div>
                    ))}
                  </div>
                  <div className="drawer-divider" />
                  {!confirmDelete ? (
                    <div className="drawer-actions">
                      <button
                        className="drawer-btn edit"
                        onClick={() => setEditMode(true)}
                      >
                        Edit Profile
                      </button>
                      <button
                        className="drawer-btn delete"
                        onClick={() => setConfirmDelete(true)}
                      >
                        Delete Profile
                      </button>
                    </div>
                  ) : (
                    <div className="delete-confirm-box">
                      <p>
                        Are you sure you want to delete{" "}
                        <strong>{selectedUser.name}</strong>?
                      </p>
                      <div className="delete-confirm-btns">
                        <button
                          className="drawer-btn delete"
                          onClick={() => handleDelete(selectedUser.id)}
                        >
                          Yes, Delete
                        </button>
                        <button
                          className="drawer-btn cancel"
                          onClick={() => setConfirmDelete(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <p className="drawer-section-title">Edit Profile</p>
                  {(
                    [
                      "name",
                      "mobile",
                      "email",
                      "village",
                      "taluka",
                      "district",
                      "state",
                    ] as (keyof CardUser)[]
                  ).map((field) => (
                    <div className="edit-field" key={field}>
                      <label>
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      <input
                        value={(editData as CardUser)[field] ?? ""}
                        onChange={(e) =>
                          setEditData((prev) =>
                            prev ? { ...prev, [field]: e.target.value } : prev,
                          )
                        }
                      />
                    </div>
                  ))}
                  <div className="drawer-actions">
                    <button
                      className="drawer-btn edit"
                      onClick={handleEditSave}
                    >
                      Save Changes
                    </button>
                    <button
                      className="drawer-btn cancel"
                      onClick={() => setEditMode(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
