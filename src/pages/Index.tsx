import React from "react";
import ArtworkTable from "../components/ArtworkTable";

// PrimeReact Styles
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Artwork Explorer</h1>
          <p className="text-gray-500 max-w-2xl">
            Browse and manage artworks from the Art Institute of Chicago. 
            Features server-side pagination and persistent selection across pages.
          </p>
        </header>

        <main>
          <ArtworkTable />
        </main>
      </div>
    </div>
  );
};

export default Index;