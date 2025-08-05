import {
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
  FaCheckCircle,
} from "react-icons/fa";
import Button from "../../shared/Button";
import { Link } from "react-router-dom";
function index() {
  return (
    <>
      <h2 className="text-center mb-3 mt-5 text-2xl">
        Lesson 12: Keys Z and X
      </h2>
      <ul>
        <li className="flex justify-between m-auto w-3/5 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">12.1</span>
            <span className="text-blue-900 underline">New keys: Z X</span>
          </div>
          3 - 5 min
        </li>
        <li className="flex justify-between m-auto w-3/5 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">12.2</span>
            <span className="text-blue-900 underline">Word drill</span>
          </div>
          3 - 5 min
        </li>
        <li className="flex justify-between m-auto w-3/5 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">12.3</span>
            <span className="text-blue-900 underline">Sentence drill</span>
          </div>
          3 - 5 min
        </li>
        <li className="flex justify-between m-auto w-3/5 my-3 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">12.4</span>
            <span className="text-blue-900 underline">Paragraph drill</span>
          </div>
          3 - 5 min
        </li>
        <li className="flex justify-between m-auto w-3/5 my-3 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">12.5</span>
            <span className="text-blue-900 underline">Tip: Typing tests</span>
          </div>
        </li>
        <li className="flex justify-between m-auto w-3/5 my-3 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">12.6</span>
            <span className="text-blue-900 underline">Text drill</span>
          </div>
          3 - 5 min
        </li>
        <li className="flex justify-between m-auto w-3/5 my-3 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">12.7</span>
            <span className="text-blue-900 underline">
              Completed - what next?
            </span>
          </div>
          2min
        </li>
      </ul>
      <div className="w-3/5 m-auto flex justify-between my-5">
        <Link to={""}>
          <FaAngleDoubleLeft className="border border-blue-700 rounded-full p-1 text-blue-700 bg-gray-400 text-4xl" />
          <span>Lesson 11</span>
        </Link>
        <Link to={""}>
          <FaCheckCircle className="border border-blue-700 rounded-full p-1 text-blue-700 bg-gray-400 text-4xl" />
          <span>Completed</span>
        </Link>
      </div>
      <div className="px-14">
        <div className="flex justify-between items-center gap-28">
          <div className="text-sm basis-full">
            <h3 className="text-center mb-3">Course Progress</h3>
            <div>
              <div className="flex justify-between border px-1">
                <p>2:03 h</p>
                <p>4:44 h</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col basis-full">
            <Button>Course contents</Button>
            <Button>Adjust course duration</Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default index;
