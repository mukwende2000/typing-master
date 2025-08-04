import { FaAngleDoubleLeft, FaAngleDoubleRight } from "react-icons/fa";
import { touchTyping } from "../../data/courses";
import Button from "../../shared/Button";
import { v4 as uuidv4 } from "uuid";

function index() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl text-green-100 mb-2">Touch Typing Course</h1>
        <Button>Change Course</Button>
      </div>
      <ul className="flex gap-4 font-bold">
        {/* {touchTyping.lessons.map((lesson, index) => {
          return (
            <li
              key={uuidv4()}
              className="hover:text-blue-900 text-lg text-green-600"
            >
              <button>{index + 1}</button>
            </li>
          );
        })} */}
      </ul>
      <h2 className="text-center mb-3 mt-5 text-2xl">Lesson 1: The Home Row</h2>
      <ul>
        <li className="flex justify-between m-auto w-3/5 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">1.1</span>
            <span className="text-blue-900 underline">Touch Typing Course</span>
          </div>
          3 min
        </li>
        <li className="flex justify-between m-auto w-3/5 my-3 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">1.2</span>
            <span className="text-blue-900 underline">New key: Home row</span>
          </div>
          3 - 5 min.
        </li>
        <li className="flex justify-between m-auto w-3/5 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">1.3</span>
            <span className="text-blue-900 underline">
              Understanding results
            </span>
          </div>
          3 min
        </li>
        <li className="flex justify-between m-auto w-3/5 my-3 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">1.4</span>
            <span className="text-blue-900 underline">Key drill</span>
          </div>
          3 - 5 min
        </li>
        <li className="flex justify-between m-auto w-3/5 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">1.5</span>
            <span className="text-blue-900 underline">Tip: Typing tests</span>
          </div>
        </li>
        <li className="flex justify-between m-auto w-3/5 my-3 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">1.6</span>
            <span className="text-blue-900 underline">Word drill</span>
          </div>
          3 - 5 min
        </li>
        <li className="flex justify-between m-auto w-3/5 text-sm">
          <div>
            <input type="checkbox" name="" id="" />
            <span className="inline-block mx-3">1.7</span>
            <span className="text-blue-900 underline">Paragraph drill</span>
          </div>
          3 - 5 min
        </li>
      </ul>
      <div className="w-3/5 m-auto flex justify-between my-5">
        <button>
          <FaAngleDoubleLeft className="border border-blue-700 rounded-full p-1 text-blue-700 bg-gray-400 text-4xl" />
          <span>Lesson 2</span>
        </button>
        <button>
          <FaAngleDoubleRight className="border border-blue-700 rounded-full p-1 text-blue-700 bg-gray-400 text-4xl" />
          <span>Lesson 3</span>
        </button>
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
    </div>
  );
}

export default index;
