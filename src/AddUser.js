import React, { useState } from "react";

function AddUser() {
  const [name, setName] = useState("");

  const addUser = async () => {
    await fetch("http://localhost:5000/users", {  // load balancer port
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name })
});

    setName("");
  };

  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button onClick={addUser}>Add User</button>
    </div>
  );
}

export default AddUser;
