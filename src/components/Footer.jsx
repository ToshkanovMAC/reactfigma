import logo from "../assets/footerlogo.png";
import facebook from "../assets/facebook.svg";
import instagram from "../assets/instagram.svg";
import twitter from "../assets/twitter.svg";
import linkedin from "../assets/linkedin.svg";
import youtube from "../assets/youtube.svg";

function Footer() {
  return (
    <div className="bg-[#071c2b] text-gray-300 py-16">
      <div className="max-w-[1200px] mx-auto grid grid-cols-4 gap-10">
        
        <div>
          <img src={logo} alt="logo" className="h-8 mb-4" />
          <p className="text-sm leading-6">
            STORE - worldwide fashion store since 1978.
            We sell over 1000+ branded products on our web-site.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">INFORMATION</h4>
          <ul className="space-y-2 text-sm">
            <li>New Collection</li>
            <li>About Store</li>
            <li>Contact Us</li>
            <li>Latest News</li>
            <li>Our Sitemap</li>
            <li>Orders History</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">FOOTER MENU</h4>
          <ul className="space-y-2 text-sm">
            <li>Instagram profile</li>
            <li>New Collection</li>
            <li>Contact Us</li>
            <li>Latest News</li>
            <li>Terms & Conditions</li>
            <li>Purchase Theme</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">
            ABOUT THE STORE
          </h4>
          <p className="text-sm mb-6 leading-6">
            STORE - worldwide fashion store since 1978.
            We sell over 1000+ branded products on our web-site.
          </p>

          <div className="flex gap-4">
            <img src={facebook} alt="facebook" className="h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            <img src={instagram} alt="instagram" className="h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            <img src={twitter} alt="twitter" className="h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            <img src={linkedin} alt="linkedin" className="h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            <img src={youtube} alt="youtube" className="h-5 opacity-70 hover:opacity-100 cursor-pointer" />
          </div>

        </div>

      </div>
    </div>
  );
}

export default Footer;
