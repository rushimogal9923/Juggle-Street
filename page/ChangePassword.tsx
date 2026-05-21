// import React, { useState } from "react";
// import { changePassword } from "../services/authService";

// const Settings = () => {
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleChangePassword = async () => {
//     setError("");
//     setSuccess("");

//     if (!oldPassword || !newPassword || !confirmPassword)
//       return setError("All fields are required");
//     if (newPassword !== confirmPassword)
//       return setError("Passwords do not match");

//     try {
//       await changePassword(oldPassword, newPassword, confirmPassword);
//       setSuccess("Password changed successfully");
//       setOldPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//     } catch (err: any) {
//       const msg = err.response?.data?.message ?? "";
//       setError(
//         msg.toLowerCase().includes("current")
//           ? "Current password is incorrect"
//           : "Failed to change password",
//       );
//     }
//   };

//   const inputStyle = (hasError = false): React.CSSProperties => ({
//     width: "100%",
//     padding: "16px",
//     marginBottom: "8px",
//     borderRadius: "12px",
//     border: `2px solid ${hasError ? "#E24B4A" : "green"}`,
//     background: "#e9ecef",
//     fontSize: "14px",
//     outline: "none",
//     boxSizing: "border-box",
//   });

//   return (
//     <div style={{ minHeight: "100vh", background: "#f3f4f6", padding: "40px" }}>
//       <div style={{ maxWidth: "500px" }}>
//         <h2
//           style={{
//             fontSize: "28px",
//             fontWeight: "700",
//             color: "#555",
//             marginBottom: "20px",
//           }}
//         >
//           General Settings
//         </h2>
//         <hr style={{ marginBottom: "20px", borderColor: "#ddd" }} />

//         {error && (
//           <p
//             style={{ color: "#E24B4A", marginBottom: "16px", fontSize: "14px" }}
//           >
//             {error}
//           </p>
//         )}
//         {success && (
//           <p
//             style={{ color: "#16a34a", marginBottom: "16px", fontSize: "14px" }}
//           >
//             {success}
//           </p>
//         )}

//         <input
//           type="password"
//           placeholder="Current Password*"
//           value={oldPassword}
//           onChange={(e) => setOldPassword(e.target.value)}
//           style={inputStyle(!!error && !oldPassword)}
//         />

//         <input
//           type="password"
//           placeholder="Enter New Password*"
//           value={newPassword}
//           onChange={(e) => setNewPassword(e.target.value)}
//           style={inputStyle(!!error && !newPassword)}
//         />

//         <input
//           type="password"
//           placeholder="Confirm New Password*"
//           value={confirmPassword}
//           onChange={(e) => setConfirmPassword(e.target.value)}
//           style={inputStyle(!!error && !confirmPassword)}
//         />

//         <button
//           onClick={handleChangePassword}
//           style={{
//             width: "100%",
//             padding: "16px",
//             borderRadius: "12px",
//             border: "none",
//             background: "#ffa000",
//             color: "#fff",
//             fontWeight: "600",
//             fontSize: "16px",
//             cursor: "pointer",
//           }}
//         >
//           Change Password
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Settings;
