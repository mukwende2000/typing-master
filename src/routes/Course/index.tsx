import { touchTyping } from "../../data/courses";
import Button from "../../shared/Button";
import { v4 as uuidv4 } from "uuid";
import { Link, Outlet } from "react-router-dom";

function index() {
  const lessonNumbers = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
  ];
  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl text-green-100 mb-2">Touch Typing Course</h1>
        <Button>Change Course</Button>
      </div>
      <ul className="flex gap-4 font-bold">
        {lessonNumbers.map((number) => {
          return (
            <li
              key={uuidv4()}
              className="hover:text-blue-900 text-lg text-green-600"
            >
              <Link to={`/course/lesson${number}`}>{number}</Link>
            </li>
          );
        })}
      </ul>
      <Outlet />
    </div>
  );
}

export default index;
