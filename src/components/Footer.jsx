import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer mt-auto text-white">
      <div className="container py-3">

        <div className="row text-center text-md-start">

          <div className="col-md-3 mb-0">
            <h6 className="fw-bold">Support</h6>
            <p><a href="/dashboard">Manage donations</a></p>
            <p><a href="#">Contact support</a></p>
            <p><a href="#">Safety guidelines</a></p>
          </div>

          <div className="col-md-3 mb-0">
            <h6 className="fw-bold">Discover</h6>
            <p><a href="#">Food tips</a></p>
            <p><a href="#">Community stories</a></p>
            <p><a href="#">Nearby help</a></p>
          </div>
          
          <div className="col-md-3 mb-0">
  <h6 className="fw-bold">Follow Us</h6>

  <p>
    <a href="https://facebook.com" target="_blank" rel="noreferrer">
      <FaFacebook /> Facebook
    </a>
  </p>

  <p>
    <a href="https://instagram.com" target="_blank" rel="noreferrer">
      <FaInstagram /> Instagram
    </a>
  </p>

  <p>
    <a href="https://twitter.com" target="_blank" rel="noreferrer">
      <FaTwitter /> Twitter
    </a>
  </p>
</div>

          <div className="col-md-3 mb-0">
            <h6 className="fw-bold">About</h6>
            <p><a href="/about">About FoodConnect</a></p>
            <p><a href="#">How it works</a></p>
            <p><a href="#">Careers</a></p>
          </div>

        </div>

        <hr className="border-light" />

        <div className="d-flex flex-column align-items-center text-center">

          <div className="mb-1 mb-md-0">
            <h5 className="fw-bold mb-1">🍽 FoodConnect</h5>
            <small>
              © {new Date().getFullYear()} FoodConnect. Designed & Developed by Rukshidha M K
            </small>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;