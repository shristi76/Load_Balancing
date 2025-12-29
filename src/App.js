import React from "react";
import AddUser from "./AddUser";
import UserList from "./UserList";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h2>Load Balanced Application</h2>
      <AddUser />
      <UserList />
    </div>
  );
}

export default App;
