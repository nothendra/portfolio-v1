import logo from "../../../assets/logo.png";
import { Link } from "react-scroll";

/* Footer nabLinks */
const navItems = [
  { id: 1, name: "Home", url: "introduction" },
  { id: 2, name: "About", url: "profile" },
  { id: 4, name: "Portfolio", url: "portfolio" },
  { id: 6, name: "Services", url: "services" },
  { id: 7, name: "Contact", url: "contact" },
];
const copyrightYear = new Date().getFullYear();

const Footer = () => {
  return (
    <div className="pt-16 pb-10 md:pt-32 md:pb-20 content max-2xl:px-3">
  <div className="flex max-md:flex-col justify-between mx-0 items-center h-full w-full text-neutral-200">
        <a href="#" className="flex items-center border-0">
          <p className="text-3xl sm:text-[32px] my-auto ms-[12px] font-semibold">
            Mahendra
          </p>
        </a>
        <div className="mx-7 max-md:my-7 text-center">
          {navItems.map((item) => (
            <Link
            smooth={true}
      duration={1000}
      spy={true}
      offset={-150}
              key={item.id}
              to={item.url.toLowerCase()}
              className="mx-2 group inline-block relative w-fit text-[12px] sm:text-[16px]"
            >
              {item.name}
              <span className="absolute left-0 bottom-0 h-0.5 w-full bg-white scale-x-0 duration-300 group-hover:scale-x-100"></span>
            </Link>
          ))}
        </div>
        <p className="text-[12px] sm:text-[16px]">
          Copyright &copy; {copyrightYear}
        </p>
      </div>
    </div>
  );
};

export default Footer;
