import React, { useEffect, useState } from "react";
import { auth, db } from "../../components/firebase";
import { collection, getDocs } from "firebase/firestore";
import Navbar from "../../components/Navbar/Navbar";
import "./ViewSoil.css";

function ViewSoil() {
  const [soils, setSoils] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch soils from Firestore
  useEffect(() => {
    const fetchSoils = async () => {
      try {
        const snapshot = await getDocs(collection(db, "Soils"));
        const soilList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSoils(soilList);
      } catch (err) {
        console.error("Error fetching soils:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSoils();

    // ✅ Auth listener
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser || null);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <p>Loading soil details...</p>;

  return (
    <>
      <Navbar user={user} />
      <div className="view-soil-page">
        <h2>🌱 All Soil Types & Distributors</h2>

        {soils.length > 0 ? (
          <div className="soil-list">
            {soils.map((soil) => (
              <div key={soil.id} className="soil-card">
                {/* Soil Info */}
                <img
                  src={soil.imageUrl}
                  alt={soil.type}
                  className="soil-img"
                  onError={(e) => (e.target.style.display = "none")}
                />
                <h3>{soil.type}</h3>
                <p>
                  <strong>Fertility:</strong> {soil.fertilityLevel}
                </p>
                <p>{soil.description}</p>

                {/* Distributor Info */}
                <div className="distributor-info">
                  <h4>🏢 Distributor</h4>
                  <p>
                    <strong>Name:</strong> {soil.distributor?.name}
                  </p>
                  <p>
                    <strong>Contact:</strong> {soil.distributor?.contact}
                  </p>
                  <p>
                    <strong>Email:</strong> {soil.distributor?.email}
                  </p>
                  <p>
                    <strong>Address:</strong> {soil.distributor?.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No soil details available.</p>
        )}
      </div>
    </>
  );
}

export default ViewSoil;
