import { ReactNode } from "react";
import { FaCaretRight } from "react-icons/fa";

function index({ children }: { children: ReactNode }) {
  return (
    <button className="text-sm bg-green-500 border border-gray-700 px-3 rounded-lg text-blue-900 mt-5 hover:underline">
      <FaCaretRight className="inline text-blue" /> {children}
    </button>
  );
}

export default index;
