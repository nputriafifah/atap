import React, { useState } from "react";
import KostDashboard from "./pages/KostDashboard";
import KostDetail from "./pages/KostDetail";

function App() {
  // State untuk menyimpan kost mana yang sedang dipilih
  const [selectedKost, setSelectedKost] = useState(null);

  return (
    <div className="App">
      {selectedKost ? (
        /* Jika ada kost yang dipilih, tampilkan halaman Detail */
        <KostDetail 
          item={selectedKost} 
          onBack={() => setSelectedKost(null)} 
        />
      ) : (
        /* Jika tidak ada (null), tampilkan Dashboard utama */
        <KostDashboard 
          onSelectKost={(kost) => setSelectedKost(kost)} 
        />
      )}
    </div>
  );
}

export default App;