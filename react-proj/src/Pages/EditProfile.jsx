import { useState } from "react";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const navigate = useNavigate();
  const savedUser = JSON.parse(localStorage.getItem("currentUser")) || { name: "", email: "" };

  const [user, setUser] = useState(savedUser);

  function handleSave() {
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert(" Profile updated successfully!");
    navigate("/profile");
  }  

  function handleCancel() {
    navigate("/profile");
  }
     
  return (
    <div
      style={{
        textAlign: "center",
        boxShadow: "0 4px 8px 0 grey, 0 6px 20px 0 grey",
        padding: "30px",
        borderRadius: "10px",
        marginTop: "50px",
        width: "600px",
        margin: "auto",
      }}
    >
      <h1 style={{ color: "blue", marginBottom: "20px" }}>✏️ Edit Profile</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
        style={{
          width: "90%",
          padding: "10px",
          marginBottom: "15px",
          borderRadius: "5px",
          border: "1px solid gray",
        }}
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        style={{
          width: "90%",
          padding: "10px",
          marginBottom: "15px",
          borderRadius: "5px",
          border: "1px solid gray",
        }}
      />

      <div style={{ marginTop: "10px" }}>
        <button
          onClick={handleSave}
          style={{
            border: "2px solid blue",
            backgroundColor: "white",
            color: "blue",
            borderRadius: "5px",
            padding: "5px 10px",
            marginRight: "10px",
          }}
        >
          ✅ Save
        </button>

        <button
          onClick={handleCancel}
          style={{
            border: "2px solid blue",
            backgroundColor: "white",
            color: "blue",
            borderRadius: "5px",
            padding: "5px 10px",
          }}
        >
          ❌ Cancel
        </button>
      </div>
    </div>
  );
};

export default EditProfile;
