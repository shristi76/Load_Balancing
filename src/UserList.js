import React, { useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [server, setServer] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/users");
      const data = await res.json();

      setUsers(data.data);
      setServer(data.server);

      // 🔔 POPUP
      alert("Response from " + data.server);
    } catch (err) {
      alert("Error connecting to backend");
      console.error(err);
    }
  };

  return (
    <div>
      <button onClick={fetchUsers}>Fetch Users</button>

      <p><b>Last Response:</b> {server}</p>

      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
