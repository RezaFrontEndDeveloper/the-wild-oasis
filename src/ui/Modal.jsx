import { IoMdClose } from "react-icons/io";

function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/65 backdrop-blur-[8px]">
      <div className="bg-white border border-stone-200 p-8 flex flex-col gap-8 justify-center items-center rounded-2xl w-[500px] ">
        <div className="flex justify-end items-end w-full">
          <IoMdClose
            onClick={() => onClose(false)}
            className="cursor-pointer transition-transform duration-300 hover:rotate-90"
          />
        </div>
        <div className="w-full flex justify-center">{children}</div>
      </div>
    </div>
  );
}
export default Modal;
