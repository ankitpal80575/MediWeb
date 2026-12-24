


import { useState, useEffect } from "react";



import { demoMedicines } from "./data/medicines";
import Hero from "./Components/Hero";
import Services from "./Components/Services";
import MedicineStock from "./Components/MedicineStock";
import DrugLicence from "./Components/DrugLicence";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import OwnerSidebar from "./Components/Ownerdash";
import Navbar from "./Components/Navbar";
import OwnerDashboard from "./Components/Ownerdash";

const defaultStore = {
  name: "Riya Medical Store",
  ownerName: "Demo Owner",
  phone: "",
  email: "",
  address: "Main Market Road, Uttar Pradesh",
  openingHours: "8:00 AM - 10:00 PM",
  sundayHours: "9:00 AM - 8:00 PM",
};

function App() {
  // Website editing mode

  const [isAdmin, setIsAdmin] = useState(false);

  // Separate owner dashboard

  const [dashboardOpen, setDashboardOpen] = useState(false);

  // Medicine data

  const [medicines, setMedicines] = useState(() => {
    try {
      const saved = localStorage.getItem(
        "riya_medical_inventory_v2"
      );

      const data = saved ? JSON.parse(saved) : demoMedicines;

      return Array.isArray(data) ? data : demoMedicines;
    } catch {
      return demoMedicines;
    }
  });

  // Store information

  const [store, setStore] = useState(() => {
    try {
      const saved = localStorage.getItem(
        "riya_medical_store"
      );

      return saved
        ? { ...defaultStore, ...JSON.parse(saved) }
        : defaultStore;
    } catch {
      return defaultStore;
    }
  });

  // Save medicine data

  useEffect(() => {
    try {
      localStorage.setItem(
        "riya_medical_inventory_v2",
        JSON.stringify(medicines)
      );
    } catch (error) {
      console.error("Inventory storage failed:", error);
    }
  }, [medicines]);

  // Save store information

  useEffect(() => {
    try {
      localStorage.setItem(
        "riya_medical_store",
        JSON.stringify(store)
      );
    } catch (error) {
      console.error("Store storage failed:", error);
    }
  }, [store]);

  // Add medicine

  const handleAdd = (data) => {
    const newMedicine = {
      ...data,
      id: crypto.randomUUID(),
    };

    setMedicines((prev) => [
      ...prev,
      newMedicine,
    ]);
  };

  // Update medicine

  const handleUpdate = (data) => {
    setMedicines((prev) =>
      prev.map((item) =>
        item.id === data.id
          ? { ...item, ...data }
          : item
      )
    );
  };

  // Delete medicine

  const handleDelete = (id) => {
    setMedicines((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Reset demo inventory

  const handleResetDemo = () => {
    setMedicines(
      demoMedicines.map((item) => ({ ...item }))
    );
  };

  // Toggle website editing mode

  const handleToggleAdmin = () => {
    setIsAdmin((prev) => !prev);
  };

  // Open owner dashboard

  const handleOpenDashboard = () => {
    setDashboardOpen(true);
    window.scrollTo(0, 0);
  };

  // Close owner dashboard

  const handleCloseDashboard = () => {
    setDashboardOpen(false);
    setIsAdmin(false);
    window.scrollTo(0, 0);
  };

  // Owner Dashboard View

  if (dashboardOpen) {
  return (
    <OwnerDashboard
      medicines={medicines}
      onAdd={handleAdd}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
      onResetDemo={handleResetDemo}
      store={store}
      onUpdateStore={setStore}
      onLogout={() => {
        setDashboardOpen(false);
        setIsAdmin(false);
      }}
    />
  );
}
  // Customer Website View

  return (
    <>
      <Navbar
        isAdmin={isAdmin}
        onToggleAdmin={handleToggleAdmin}
        onOpenDashboard={handleOpenDashboard}
        phone={store.phone}
      />

      <Hero />

      <Services />

      <MedicineStock
        key={isAdmin ? "owner" : "customer"}
        medicines={medicines}
        isAdmin={isAdmin}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        onResetDemo={handleResetDemo}
      />

      <DrugLicence
        isAdmin={isAdmin}
      />

      <Contact
        storeName={store.name}
        phone={store.phone}
        email={store.email}
        address={store.address}
        mapUrl={store.mapUrl}
        mapEmbedUrl={store.mapEmbedUrl}
      />

      <Footer
        phone={store.phone}
        email={store.email}
        address={store.address}
      />
    </>
  );
}

export default App;