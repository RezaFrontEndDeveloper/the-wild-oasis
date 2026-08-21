import { ClipLoader } from "react-spinners";

function Loader() {
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <ClipLoader color="blue" />
    </div>
  );
}
export default Loader;
