import { useContext, useState, useRef, useEffect } from "react";
import UserContext from "./context/UserContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const { user, logout } = useContext(UserContext);
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState({});
    const [hasImage, setHasImage] = useState(false);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

    async function fetchProfile() {
        try {
            const result = await fetch(`${API_URL}/api/user/profile`, {
                credentials: "include"
            });

            if (result.status === 401) {
                logout();
                navigate("/login");
            } else {
                const profileData = await result.json();
                if (profileData.profileImage) {
                    setHasImage(true);
                }
                setData(profileData);
                setIsLoading(false);
            }
        } catch (error) {
            console.error("Failed to fetch profile:", error);
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchProfile();
    }, []);

    async function onUpdateImage() {
        const file = fileInputRef.current?.files[0];
        if (!file) {
            alert("Please select a file.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch(`${API_URL}/api/user/profile/image`, {
                method: "POST",
                body: formData,
                credentials: "include"
            });

            if (response.ok) {
                alert("Image updated successfully.");
                fetchProfile();
            } else {
                const errorData = await response.json();
                alert(`Failed to update image: ${errorData.message}`);
            }
        } catch (err) {
            alert("Error uploading image.");
            console.error(err);
        }
    }

    async function onDeleteImage() {
        if (!window.confirm("Are you sure you want to delete your profile image?")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/user/profile/image`, {
                method: "DELETE",
                credentials: "include"
            });

            if (response.ok) {
                alert("Image deleted successfully.");
                setHasImage(false);
                setData(prev => ({ ...prev, profileImage: null }));
            } else {
                const errorData = await response.json();
                alert(`Failed to delete image: ${errorData.message}`);
            }
        } catch (err) {
            alert("Error deleting image.");
            console.error(err);
        }
    }

    if (isLoading) return <div>Loading...</div>;

    return (
        <div style={{ padding: 20 }}>
            <h3>Profile</h3>
            <div>
                <p><strong>ID:</strong> {data._id}</p>
                <p><strong>Email:</strong> {data.email}</p>
                <p><strong>First Name:</strong> {data.firstname}</p>
                <p><strong>Last Name:</strong> {data.lastname}</p>

                <div style={{ marginTop: 20 }}>
                    {hasImage && data.profileImage && (
                        <div>
                            <img
                                src={`${API_URL}${data.profileImage}`}
                                alt="Profile"
                                style={{ width: 150, height: 150, objectFit: "cover", borderRadius: "50%", marginBottom: 10 }}
                            />
                            <br />
                            <button onClick={onDeleteImage} style={{ marginBottom: 10, backgroundColor: "#ff4444", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}>
                                Delete Image
                            </button>
                        </div>
                    )}

                    <div>
                        <input
                            type="file"
                            id="profileImage"
                            name="profileImage"
                            ref={fileInputRef}
                            accept="image/*"
                        />
                        <button onClick={onUpdateImage}>Update Image</button>
                    </div>
                </div>
            </div>

            <button onClick={() => { logout(); navigate("/login"); }} style={{ marginTop: 30 }}>
                Logout
            </button>
        </div>
    );
}
