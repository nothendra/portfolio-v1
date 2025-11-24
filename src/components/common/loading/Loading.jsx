import { MoonLoader } from "react-spinners";

const Loading = () => {
  return (
    <div
      className={`flex justify-center items-center fixed bottom-0 bg-white h-[100vh] w-[100vw] mx-auto z-50 `}
    >
      <MoonLoader color="#A53DFF" size={80} />
    </div>
  );
};

export default Loading;
