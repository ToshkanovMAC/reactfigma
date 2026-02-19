import logo from "../assets/logo.svg";
import search from "../assets/search.svg";
import user from "../assets/user.svg";
import cart from "../assets/cart.svg";

function Navbar() {
  return (
    <div className="border-b">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between py-4">
        
        <img src={logo} alt="logo" className="h-8" />

        <ul className="flex gap-8 text-sm font-medium">
          <li className="cursor-pointer hover:text-blue-600">HOME</li>
          <li className="cursor-pointer hover:text-blue-600">ABOUT</li>
          <li className="cursor-pointer hover:text-blue-600">PRODUCT</li>
          <li className="cursor-pointer hover:text-blue-600">BLOG</li>
          <li className="cursor-pointer hover:text-blue-600">SHOP</li>
          <li className="cursor-pointer hover:text-blue-600">CONTACT</li>
        </ul>

        <div className="flex items-center gap-5">
          <img src={search} alt="search" className="h-5 cursor-pointer" />
          <img src={user} alt="user" className="h-5 cursor-pointer" />
          <img src={cart} alt="cart" className="h-5 cursor-pointer" />
        </div>

      </div>
    </div>
  );
}

export default Navbar;
