import React, { useState } from 'react';
import Header from './components/header';
import AddCarPage from './pages/AddCarPage';
import ListCarPage from './pages/ListCarPage';
import HistoryServicePage from './pages/HistoryServicePage';
import PartsIndenPage from './pages/PartsIndenPage';
import './index.css';

function App() {
  const [page, setPage] = useState('addcar');

  const renderPage = () => {
    switch (page) {
      case 'addcar':
        return <AddCarPage />;
      case 'listcar':
        return <ListCarPage />;
      case 'historyservis':
        return <HistoryServicePage />;
      case 'partsinden':
        return <PartsIndenPage />;
      default:
        return <AddCarPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-6xl bg-white p-8 rounded-xl shadow-lg">
        <Header page={page} setPage={setPage} />
        <div className="mt-8">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default App;