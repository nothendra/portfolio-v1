import person from "../../assets/images/selfie1.png";
import "./introduction.css";
import { Link } from 'react-scroll';
// import InformationSummary from "./InformationSummary";

// Information summary data
// const informationSummaryData = [
//   {
//     id: 1,
//     title: "Experience",
//     description: "15 Y.",
//   },
//   {
//     id: 2,
//     title: "Projects Completed",
//     description: "250+",
//   },
//   {
//     id: 3,
//     title: "Happy Clients",
//     description: "58",
//   },
// ];

const Introduction = () => {
  return (
    <div
      className="flex max-lg:flex-col-reverse items-center justify-between pt-10 lg:pt-31.5 lg:mb-27.5 max-xl:gap-2 p-2 max-xxl:px-4"
      id="introduction"
    >
      <div className="w-full flex flex-col justify-center max-lg:text-center lg:max-w-[50%]">
        <div className="w-full">
          <p className="text-3xl xxs:text-4xl sm:max-xl:text-5xl xl:text-6xl font-semibold w-full">
            Hello, I'm
            <span className="text-nowrap shrink-0 inline-block w-full">
              Raditya <span className="bg-highlight-green">Mahen</span>dra
            </span>
          </p>
          <p className="text-xs xxs:text-lg lg:text-[18px] my-6">
            I'm a <span className="bg-highlight">Software Engineering</span>{" "}
            Student and learning <span className="bg-highlight">Video Editor</span> based in
            Malang, Indonesia. I'm always excited to learn new skills, and lend my hand
            in your IT and multimedia projects.
          </p>
          <p className="text-center lg:text-start">
            <Link
              to="contact"
              smooth={true}
              offset={-150}
              duration={1000}
              className="btn-primary btn btn-xs xxs:btn-lg text-white"
            >
              Say Hello!
            </Link>
          </p>
        </div>
        {/* <div className="mx-auto lg:mx-0 relative">
          <div className="grid max-xxs:grid-flow-col grid-cols-3 w-fit mt-10 gap-1">
            {informationSummaryData.map((item) => (
              <InformationSummary key={item.id} item={item} />
            ))}
          </div>
        </div> */}
      </div>
      <div
        className={`max-w-134 w-full h-full max-lg:mx-auto aspect-[536/636] relative`}
      >
        <img
          className={` shadow-gray-200 w-full h-full absolute bottom-0 object-cover bg-white rounded-3xl`}
          src={person}
          alt="Myself"
        />
      </div>
    </div>
  );
};

export default Introduction;
