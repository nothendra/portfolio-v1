import { useEffect, useState } from "react";
import SignIn from '../../auth/SignIn';
import logo from "../../../assets/logo.png";
import { Link } from "react-scroll";

const navItems = [
  { id: 1, name: "Home", url: "introduction" },
  { id: 2, name: "About", url: "profile" },
  // { id: 3, name: "Process", url: "work-process" },
  { id: 4, name: "Portfolio", url: "portfolio" },
  // { id: 5, name: "Blog", url: "blog" },
  { id: 6, name: "Services", url: "services" },
];

const handleMenuClick = () => {
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
};

const menu = navItems.map((item) => (
  <li key={item.id} onMouseDown={(e) => e.preventDefault()}>
    <Link
      onClick={handleMenuClick}
      to={item.url.toLowerCase()}
      smooth={true}
      duration={1000}
      spy={true}
      offset={-150}
      activeStyle={{
        backgroundColor: "#9929fb",
        color: "white",
      }}
      className={`hover:text-picto-primary px-5 py-3 mx-1`}
    >
      {item.name}
    </Link>
  </li>
));

const NavBar = () => {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setPosition(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Add Contact to mobile menu items
  const mobileMenuItems = [
    ...navItems,
    { id: 'contact-mobile', name: 'Contact', url: 'contact' },
  ];

  const mobileMenu = mobileMenuItems.map((item) => (
    <li key={item.id}>
      <Link
        onClick={handleMenuClick}
        to={item.url.toLowerCase()}
        smooth={true}
        duration={1000}
        spy={true}
        offset={item.url === 'contact' ? -85 : -80}
        className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md"
      >
        {item.name}
      </Link>
    </li>
  ));

  return (
    <div
      className={`fixed top-0 left-0 w-full ${
        position > 50
          ? "bg-white/80 backdrop-blur-sm shadow-lg"
          : "bg-white/50 backdrop-blur-sm"
      } z-50 transition-all duration-300 border-b border-gray-200`}
    >
      <div className="navbar flex justify-between w-full max-w-7xl mx-auto px-6 py-2">
        <div className="flex items-center justify-between">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-lg dropdown-content rounded-box z-1 mt-4 w-auto min-w-[200px] p-2 shadow-lg font-semibold bg-white text-black"
              style={{
                marginTop: '0.75rem', // Additional spacing from navbar
                marginLeft: '-1rem'   // Align with the left edge of the navbar
              }}
            >
              {mobileMenu}
            </ul>
          </div>

          <Link
            href="#introduction"
            to={`introduction`}
            smooth={true}
            duration={900}
            className="text-2xl sm:text-[32px] font-semibold hover:text-picto-primary transition-colors duration-200"
          >
            Mahendra
          </Link>
        </div>

        <div className="lg:flex items-center">
          <ul className="hidden lg:flex menu menu-horizontal text-[16px] font-medium md:shrink-0 gap-1">
            {menu}
          </ul>
          <p className="flex gap-2">
            <Link
              className="hidden lg:flex btn btn-sm xs:btn-md sm:btn-lg border-picto-primary text-picto-primary hover:bg-picto-primary hover:border-picto-primary hover:text-white"
              href="#contact"
              offset={-170}
              spy={true}
              to={`contact`}
              smooth={true}
              duration={1000}
            >
              Contact
            </Link>
            <button
            className="btn btn-sm xs:btn-md sm:btn-lg btn-primary text-white hover:bg-picto-primary-dark"
            onClick={() => setShowAuthModal(true)}
            >
              Sign In
            </button>
            {/* <Link
              className="btn btn-sm xs:btn-md sm:btn-lg btn-primary text-white hover:bg-picto-primary-dark"
              href="#signin"
              to={`signin`}
              smooth={true}
              duration={900}
            >
              Sign In
            </Link> */}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
