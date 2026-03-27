import React from 'react';

const CompanyInfo = () => {
  return (
    <div className="info-cards-section margin-top-30">
      {/* Policy Documents Card */}
      <div className="info-card">
        <h2 className="card-subtitle">Policy Documents</h2>
        <ul className="card-buttons">
          <li>
            <a 
              className="id" 
              target="_blank" 
              rel="noopener noreferrer"
              href="/assets/annexure-e-investor-charter-in-respect-of-ias.pdf#toolbar=0"
            > 
              Investor Charter 
            </a>
          </li>
          <li>
            <a 
              className="id" 
              href="/assets/complaint-data-to-be-displayed-by-ias.pdf#toolbar=0" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              SEBI Complaints
            </a>
          </li>
          <li>
            <a 
              className="id"
              target="_blank" 
              rel="noopener noreferrer"
              href="/assets/ciapl-grievance-redressal-policy.pdf#toolbar=0"
            >
              Grievance Policy 
            </a>
          </li>
          <li>
            <a 
              className="id"
              href="/assets/ciapl-aml-and-kyc-policy.pdf#toolbar=0"
              target="_blank" 
              rel="noopener noreferrer"
            >
              AML Policy 
            </a>
          </li>
        </ul>
      </div>

      {/* External Links Card */}
      <div className="info-card">
        <h2 className="card-subtitle">Quick Links</h2>
        <ul className="card-buttons">
          <li>
            <a 
              className="id"
              href="https://scores.sebi.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              SCORES ID : IADC0049 
            </a>
          </li>
          <li>
            <a 
              className="id" 
              target="_blank" 
              rel="noopener noreferrer"
              href="https://smartodr.in/login"
            >
              ODR Portal 
            </a>
          </li>
          <li>
            <a 
              className="id"
              href="mailto:admin@creaegis.in"
            >
              Submit Complaint
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default CompanyInfo;
