import Roles from "./Roles";
import { Link } from "react-scroll";

const rolesData = [
  {
    id: 1,
    title: "Full-stack Web Development",
    description:
      "I design and build web applications through responsive and performant stacks such as Next.js or Laravel that ensures optimal feature experience.",
  },
  {
    id: 2,
    title: "Video Editting",
    description:
      "I craft visually appealing and engaging videos through motion graphics & compositing using DaVinci Resolve to tell stories and maximize attention retention.",
  },
  {
    id: 3,
    title: "IT Project Assistance",
    description:
      "I assist in the development of projects by providing support and proper documentation to ensure best information exchange between your clients.",
  },
];

const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">What do I do?</p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            I offer services regarding web development and video editting for learning
            opportunities as a software engineering student.
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
            My approach combines creativity and technical expertise to deliver
            solutions that are both visually appealing and highly functional for
            prospects.
          </p>
        </div>
        <Link
          href="contact#"
          offset={-170}
          spy={true}
          to={`contact`}
          smooth={true}
          duration={1000}
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          Say Hello!
        </Link>
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
