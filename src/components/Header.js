import React from 'react';

const Header = () => {
  return (
    <aside>
      <div className="row">
        <div className="col-md-12">
          <div className="social-icon mobile-hide">
            <h1>CREAEGIS INVESTMENT ADVISERS PVT LTD</h1>
            <div className="socialSec">
              <p>
                776, 2ND FLOOR, 100 FEET ROAD, HAL II STAGE, BANGALORE 560 038 | 
                <b>Phone :</b> +91 80 3571 1712 | 
                <b>Mail id :</b> <a className="mail-link-under-line" target="_blank" rel="noopener noreferrer" href="mailto:admin@creaegis.in">admin@creaegis.in</a>
              </p>
              <p className="pb-0">
                <b>Principal Officer :</b> Mr. Ignatius Chinnappa Sanjai |
                <b>Contact Number :</b> +91 80 3571 1712 | 
                <b>Mail id :</b> <a className="mail-link-under-line" target="_blank" rel="noopener noreferrer" href="mailto:info@ciapltd.in">info@ciapltd.in</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Header;
