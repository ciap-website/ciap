import React from 'react';
import './App.css';
import Header from './components/Header';
import CompanyInfo from './components/CompanyInfo';
import PolicyLinks from './components/PolicyLinks';
import OfficeAddress from './components/OfficeAddress';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <div className="l_page">
        <main className="info-left">
          <div className="container">
            <Header />
            <CompanyInfo />
            
            {/* Side by side SEBI cards */}
            <div className="row margin-top-30">
              <div className="col-md-6">
                <PolicyLinks />
              </div>
              <div className="col-md-6">
                <OfficeAddress />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
