import logo from "../assets/imges/cabin.4417330275f78faa31c3.png";
import img from "../assets/imges/cake.6554473016d32b343f02.png";
import imgs from "../assets/imges/circus.494a4a914b5471b41f3e.png";

export default function Protofolio() {
  return (
    <div>
      <section className="protofolio">
        <div className="container">
          <h2>PORTFOLIO COMPONENT</h2>
          <div className="protofolio-divider mb-3 d-flex justify-content-center align-items-center">
            <div className="lines me-3"></div>
            <i className="fa-solid fa-star"></i>
            <div className="lines ms-3"></div>
          </div>
          <div className="row g-5">
            <div className="col-lg-4 col-md-6 col-sm-12 mb-5 px-3">
              <div className="rounded-3 overflow-hidden position-relative">
                <img className="w-100 rounded-3" src={logo} alt="" />
                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center">
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 mb-5 px-3">
              <div className="rounded-3 overflow-hidden position-relative">
                <img className="w-100 rounded-3" src={img} alt="" />
                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center">
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 mb-5 px-3">
              <div className="rounded-3 overflow-hidden position-relative">
                <img className="w-100 rounded-3" src={imgs} alt="" />
                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center">
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 mb-5 px-3">
              <div className="rounded-3 overflow-hidden position-relative">
                <img className="w-100 rounded-3" src={logo} alt="" />
                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center">
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 mb-5 px-3">
              <div className="rounded-3 overflow-hidden position-relative">
                <img className="w-100 rounded-3" src={img} alt="" />
                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center">
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 mb-5 px-3">
              <div className="rounded-3 overflow-hidden position-relative">
                <img className="w-100 rounded-3" src={imgs} alt="" />
                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center">
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
