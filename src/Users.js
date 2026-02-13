import { useEffect, useState } from "react";

const API = process.env.REACT_APP_API_URL ? `${process.env.REACT_APP_API_URL}/api/user` : "http://localhost:3000/api/user";

function Users() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        username: "",
        email: "",
        firstname: "",
        lastname: "",
        password: "",
        file: null
    });
    const [editingId, setEditingId] = useState(null);

    const fetchUsers = async () => {
        try {
            const res = await fetch(API, { credentials: "include" });
            const data = await res.json();
            // Ensure data is an array before setting state
            if (Array.isArray(data)) {
                setUsers(data);
            } else {
                console.error("API did not return an array:", data);
                setUsers([]); // Reset to empty array on error
            }
        } catch (error) {
            console.error("Failed to fetch users:", error);
            setUsers([]); // Reset to empty array on error  
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const submitUser = async () => {
        const formData = new FormData();
        formData.append("username", form.username);
        formData.append("email", form.email);
        formData.append("firstname", form.firstname);
        formData.append("lastname", form.lastname);
        formData.append("password", form.password);
        if (form.file) {
            formData.append("file", form.file);
        }

        if (editingId) {
            // Update existing user
            await fetch(`${API}/${editingId}`, {
                method: "PUT",
                body: formData,
                credentials: "include",
            });
            setEditingId(null);
        } else {
            // Create new user
            await fetch(API, {
                method: "POST",
                body: formData,
                credentials: "include",
            });
        }
        setForm({ username: "", email: "", firstname: "", lastname: "", password: "", file: null });
        fetchUsers();
    };

    const deleteUser = async (id) => {
        await fetch(`${API}/${id}`, { method: "DELETE", credentials: "include" });
        fetchUsers();
    };

    const editUser = (user) => {
        setForm({
            username: user.username || "",
            email: user.email || "",
            firstname: user.firstname || "",
            lastname: user.lastname || "",
            password: "",
            file: null
        });
        setEditingId(user._id);
    };

    const cancelEdit = () => {
        setForm({ username: "", email: "", firstname: "", lastname: "", password: "", file: null });
        setEditingId(null);
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>User Manager</h2>

            <div style={{ marginBottom: 20 }}>
                <input
                    placeholder="Username"
                    value={form.username}
                    onChange={e => setForm({ ...form, username: e.target.value })}
                    style={{ marginRight: 10 }}
                />

                <input
                    placeholder="Email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={{ marginRight: 10 }}
                />

                <input
                    placeholder="First Name"
                    value={form.firstname}
                    onChange={e => setForm({ ...form, firstname: e.target.value })}
                    style={{ marginRight: 10 }}
                />

                <input
                    placeholder="Last Name"
                    value={form.lastname}
                    onChange={e => setForm({ ...form, lastname: e.target.value })}
                    style={{ marginRight: 10 }}
                />

                <input
                    placeholder="Password"
                    type="password"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    style={{ marginRight: 10 }}
                />

                <input
                    type="file"
                    onChange={e => setForm({ ...form, file: e.target.files[0] })}
                    style={{ marginRight: 10 }}
                />

                <button onClick={submitUser}>
                    {editingId ? "Update User" : "Add User"}
                </button>

                {editingId && (
                    <button onClick={cancelEdit} style={{ marginLeft: 10 }}>
                        Cancel
                    </button>
                )}
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr style={{ borderBottom: "2px solid #ddd" }}>
                        <th style={{ padding: 10, textAlign: "left" }}>Image</th>
                        <th style={{ padding: 10, textAlign: "left" }}>Username</th>
                        <th style={{ padding: 10, textAlign: "left" }}>Email</th>
                        <th style={{ padding: 10, textAlign: "left" }}>First Name</th>
                        <th style={{ padding: 10, textAlign: "left" }}>Last Name</th>
                        <th style={{ padding: 10, textAlign: "left" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user._id} style={{ borderBottom: "1px solid #eee" }}>
                            <td style={{ padding: 10 }}>
                                {user.profileImage && (
                                    <img
                                        src={`http://localhost:3000${user.profileImage}`}
                                        alt="Profile"
                                        style={{ width: 50, height: 50, objectFit: "cover", borderRadius: "50%" }}
                                    />
                                )}
                            </td>
                            <td style={{ padding: 10 }}>{user.username}</td>
                            <td style={{ padding: 10 }}>{user.email}</td>
                            <td style={{ padding: 10 }}>{user.firstname}</td>
                            <td style={{ padding: 10 }}>{user.lastname}</td>
                            <td style={{ padding: 10 }}>
                                <button onClick={() => editUser(user)} style={{ marginRight: 5 }}>
                                    Edit
                                </button>
                                <button onClick={() => deleteUser(user._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Users;
