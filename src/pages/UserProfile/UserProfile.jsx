import React, { useEffect, useState } from "react";
import { auth, db } from "../../components/firebase";
import { doc, getDoc } from "firebase/firestore";
import Navbar from "../../components/Navbar/Navbar";
import "./UserProfile.css";

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (currentUser) {
        try {
          // 🔑 Get extra user details from Firestore
          const docRef = doc(db, "Users", currentUser.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setUser({
              uid: currentUser.uid,
              email: currentUser.email,
              ...docSnap.data(),
            });
          } else {
            // If user doc not found, fallback to Firebase Auth only
            setUser({
              uid: currentUser.uid,
              email: currentUser.email,
              username: currentUser.displayName || "Anonymous",
              role: "User",
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar user={null} />
        <div className="profile-container">
          <h2>Loading profile...</h2>
        </div>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Navbar user={null} />
        <div className="profile-container">
          <h2>Please log in to view your profile.</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar user={user} />
      <div className="profile-container">
        <div className="profile-card">
          <h2>👤 Profile</h2>
          <p>
            <strong>Username:</strong> {user.username || "N/A"}
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${user.email}`} className="profile-email">
              {user.email}
            </a>
          </p>
          <p>
            <strong>Role:</strong> {user.role || "User"}
          </p>
        </div>
      </div>
    </>
  );
}

export default UserProfile;
