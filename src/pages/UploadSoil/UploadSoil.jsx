import React, { useState, useEffect } from "react";
import { auth, db } from "../../components/firebase";
import {
  doc,
  getDoc,
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";
import Navbar from "../../components/Navbar/Navbar";
import "./UploadSoil.css";

function UploadSoil() {
  const [soil, setSoil] = useState({
    type: "",
    description: "",
    fertilityLevel: "",
    imageUrl: "",
    distributorName: "",
    distributorContact: "",
    distributorEmail: "",
    distributorAddress: "",
  });

  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Check authentication + fetch user profile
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

  // ✅ Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSoil((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Submit soil details + distributor to Firestore
  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      type,
      description,
      fertilityLevel,
      imageUrl,
      distributorName,
      distributorContact,
      distributorEmail,
      distributorAddress,
    } = soil;

    if (
      !type ||
      !description ||
      !fertilityLevel ||
      !imageUrl ||
      !distributorName ||
      !distributorContact ||
      !distributorEmail ||
      !distributorAddress
    ) {
      return setMessage("❌ All fields are required.");
    }

    try {
      await addDoc(collection(db, "Soils"), {
        type,
        description,
        fertilityLevel,
        imageUrl,
        distributor: {
          name: distributorName,
          contact: distributorContact,
          email: distributorEmail,
          address: distributorAddress,
        },
        createdBy: user?.uid || "unknown",
        createdAt: serverTimestamp(),
      });

      setMessage("✅ Soil & Distributor details uploaded successfully!");
      setSoil({
        type: "",
        description: "",
        fertilityLevel: "",
        imageUrl: "",
        distributorName: "",
        distributorContact: "",
        distributorEmail: "",
        distributorAddress: "",
      });
    } catch (err) {
      console.error("Upload error:", err);
      setMessage("❌ Upload failed. Try again.");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please login to upload soil details.</div>;

  return (
    <>
      <Navbar user={user} />

      <div className="upload-container">
        <h2>🌱 Upload New Soil Type + Distributor</h2>
        <form onSubmit={handleSubmit} className="upload-form">
          {/* Soil details */}
          <input
            type="text"
            name="type"
            placeholder="Soil Type (e.g., Alluvial, Black, Loamy)"
            value={soil.type}
            onChange={handleChange}
          />
          <textarea
            name="description"
            placeholder="Soil Description"
            value={soil.description}
            onChange={handleChange}
          />
          <input
            type="text"
            name="fertilityLevel"
            placeholder="Fertility Level (e.g., High, Medium, Low)"
            value={soil.fertilityLevel}
            onChange={handleChange}
          />
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={soil.imageUrl}
            onChange={handleChange}
          />

          {/* Distributor details */}
          <h3>🏢 Distributor Information</h3>
          <input
            type="text"
            name="distributorName"
            placeholder="Distributor Name"
            value={soil.distributorName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="distributorContact"
            placeholder="Distributor Contact Number"
            value={soil.distributorContact}
            onChange={handleChange}
          />
          <input
            type="email"
            name="distributorEmail"
            placeholder="Distributor Email"
            value={soil.distributorEmail}
            onChange={handleChange}
          />
          <textarea
            name="distributorAddress"
            placeholder="Distributor Address"
            value={soil.distributorAddress}
            onChange={handleChange}
          />

          <button type="submit" className="upload-btn">
            Upload Soil + Distributor
          </button>
          {message && <p className="upload-message">{message}</p>}
        </form>
      </div>
    </>
  );
}

export default UploadSoil;
