import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { UserProvider } from "./context/UserContext";
import RequireAuth from "./RequireAuth";
import Login from "./Login";
import Logout from "./Logout";
import Users from "./Users";
import Items from "./Items";
import Profile from "./Profile";

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="App">
          <nav style={{ padding: 20, borderBottom: "1px solid #ddd", marginBottom: 20 }}>
            <Link to="/items" style={{ marginRight: 15, fontWeight: "bold" }}>Items</Link>
            <Link to="/users" style={{ marginRight: 15, fontWeight: "bold" }}>Users (Protected)</Link>
            <Link to="/profile" style={{ marginRight: 15, fontWeight: "bold" }}>Profile</Link>
            <Link to="/login" style={{ marginRight: 15 }}>Login</Link>
            <Link to="/logout">Logout</Link>
          </nav>

          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/logout" element={<Logout />} />

            {/* Protected Route for Profile */}
            <Route
              path="/profile"
              element={
                <RequireAuth>
                  <Profile />
                </RequireAuth>
              }
            />

            {/* Protected Route for Users */}
            <Route
              path="/users"
              element={
                <RequireAuth>
                  <Users />
                </RequireAuth>
              }
            />

            {/* Public Route for Items */}
            <Route path="/items" element={<Items />} />

            {/* Default redirect to Items or Login */}
            <Route path="/" element={<Items />} />
          </Routes>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;
