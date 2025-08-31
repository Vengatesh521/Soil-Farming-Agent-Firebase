import React, { useEffect, useState } from "react";
import { auth, db } from "../../components/firebase";
import { doc, getDoc } from "firebase/firestore";
import Navbar from "../../components/Navbar/Navbar";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const soils = [
    {
      name: "Alluvial Soil",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Alluvium.JPG/500px-Alluvium.JPG",
    },
    {
      name: "Black Soil",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/A_farm_waiting_for_rain%2C_note_black_regur_soil_-_panoramio.jpg/500px-A_farm_waiting_for_rain%2C_note_black_regur_soil_-_panoramio.jpg",
    },
    {
      name: "Laterite Soil",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Abandoned_laterite_quarry._C_014.jpg/500px-Abandoned_laterite_quarry._C_014.jpg",
    },
    {
      name: "Clay Soil",
      img: "https://i0.wp.com/geopard.tech/wp-content/uploads/2021/12/Clay.jpg?w=1200&ssl=1",
    },
    {
      name: "Silt Soil",
      img: "https://i0.wp.com/geopard.tech/wp-content/uploads/2021/12/Silt.jpg?w=1200&ssl=1",
    },
    {
      name: "Loamy Soil",
      img: "https://i0.wp.com/geopard.tech/wp-content/uploads/2021/12/Loam.jpg?w=1200&ssl=1",
    },
    {
      name: "Chalky Soil",
      img: "https://i0.wp.com/geopard.tech/wp-content/uploads/2021/12/Chalk.jpg?w=1200&ssl=1",
    },
    {
      name: "Peaty Soil",
      img: "https://i0.wp.com/geopard.tech/wp-content/uploads/2021/12/Peat.jpg?w=1200&ssl=1",
    },
    {
      name: "Sandy Soil",
      img: "https://jbms.in/wp-content/uploads/2023/08/sandy-soil.jpg",
    },
  ];

  // 🔹 Listen for Firebase Auth changes
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (currentUser) {
        try {
          const docRef = doc(db, "users", currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const mergedUser = { uid: currentUser.uid, ...docSnap.data() };
            setUser(mergedUser);
          } else {
            setUser(null);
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

  // 🔹 Slideshow timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % soils.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [soils.length]);

  if (loading) return <div className="home">Loading profile...</div>;

  return (
    <>
      <Navbar user={user} />

      <div className="home">
        <div className="home-content">
          <h1>Soil Farming Agent</h1>
          <p>
            Discover different types of soils, their properties, and how they
            influence farming, crops, and sustainability.
          </p>

          {/* 🔹 Role-based UI */}
          {user ? (
            user.role === "admin" ? (
              <div className="user-section">
                <p className="welcome-text">
                  Welcome Admin, <strong>{user.username || user.name}</strong>
                </p>
                <div className="home-buttons">
                  <Link to="/upload-soil" className="btn">
                    Post Soil Details
                  </Link>
                  <Link to="/view-soil" className="btn">
                    View Soil Details
                  </Link>
                </div>
              </div>
            ) : (
              <div className="user-section">
                <p className="welcome-text">
                  Hello, <strong>{user.username || user.name}</strong>
                </p>
                <div className="home-buttons">
                  <Link to="/view-soil" className="btn">
                    View Soil Details
                  </Link>
                </div>
              </div>
            )
          ) : (
            <div className="home-buttons">
              <Link to="/login" className="btn">
                Login
              </Link>
              <Link to="/register" className="btn-secondary">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Slideshow */}
      <div className="section gallery">
        <h2>🌱 Soil Types</h2>
        <div className="slideshow">
          <img
            src={soils[currentIndex].img}
            alt={soils[currentIndex].name}
            className="slide-img"
          />
          <h3 className="dish-name">{soils[currentIndex].name}</h3>
        </div>
      </div>

      {/* About Soil */}
      <div className="section">
        <h2>🌍 About Soil</h2>
        <p>
          Soil is the foundation of life on Earth. It nurtures plants, stores
          water, and cycles nutrients. Different soils like alluvial, black, and
          loamy support different types of crops, making soil knowledge
          essential for sustainable agriculture.
        </p>
      </div>

      {/* Why Study Soil */}
      <div className="section">
        <h2>🌾 Why Study Soil?</h2>
        <ul>
          <li>✅ Improves farming practices</li>
          <li>🌱 Helps in crop selection and yield</li>
          <li>💧 Supports water conservation</li>
          <li>🌿 Essential for environmental balance</li>
        </ul>
      </div>

      {/* Testimonials */}
      <div className="section">
        <h2>💬 Testimonials</h2>
        <p>
          “Learning about soil types improved my farm’s productivity.” —{" "}
          <strong>Arun K.</strong>
        </p>
        <p>
          “The soil knowledge hub helped me choose the right crops.” —{" "}
          <strong>Meena R.</strong>
        </p>
      </div>

      <footer className="site-footer">
        <div className="footer-content">
          <p>
            © {new Date().getFullYear()} <strong>Venkatesh Ramar</strong> |
            Email: <a href="mailto:vinex521@gmail.com">vinex521@gmail.com</a>
          </p>
          <p>
            Project: <strong>Soil Farming Agent</strong> — Powered with Firebase
            Authentication + Firestore 🚀
          </p>
        </div>
      </footer>
    </>
  );
};

export default Home;
