import { RouterProvider, createBrowserRouter } from "react-router-dom";
import RootLayout from "./Layouts/RootLayout";
import Course from "./routes/Course";
import Review from "./routes/Review";
import Statistics from "./routes/Statistics";
import Settings from "./routes/Settings";
import Satellite from "./routes/Satellite";
import Games from "./routes/Games";
import TypingTest from "./routes/TypingTest";
import Information from "./routes/Information";
import LessonOne from "./routes/LessonOne";
import LessonTwo from "./routes/LessonTwo";
import LessonThree from "./routes/LessonThree";
import LessonFour from "./routes/LessonFour";
import LessonFive from "./routes/LessonFive";
import LessonSix from "./routes/LessonSix";
import LessonSeven from "./routes/LessonSeven";
import LessonEight from "./routes/LessonEight";
import LessonNine from "./routes/LessonNine";
import LessonTen from "./routes/LessonTen";
import LessonEleven from "./routes/LessonEleven";
import LessonTwelve from "./routes/LessonTwelve";

function App() {
  const router = createBrowserRouter([
    {
      element: <RootLayout />,
      path: "/",
      children: [
        {
          element: <Course />,
          path: "/",
          children: [
            {
              element: <LessonOne />,
              path: "/course/lesson1",
            },
            {
              element: <LessonTwo />,
              path: "/course/lesson2",
            },
            {
              element: <LessonThree />,
              path: "/course/lesson3",
            },
            {
              element: <LessonFour />,
              path: "/course/lesson4",
            },
            {
              element: <LessonFive />,
              path: "/course/lesson5",
            },
            {
              element: <LessonSix />,
              path: "/course/lesson6",
            },
            {
              element: <LessonSeven />,
              path: "/course/lesson7",
            },
            {
              element: <LessonEight />,
              path: "/course/lesson8",
            },
            {
              element: <LessonNine />,
              path: "/course/lesson9",
            },
            {
              element: <LessonTen />,
              path: "/course/lesson10",
            },
            {
              element: <LessonEleven />,
              path: "/course/lesson11",
            },
            {
              element: <LessonTwelve />,
              path: "/course/lesson12",
            },
          ],
        },
        {
          element: <Review />,
          path: "/review",
        },
        {
          element: <TypingTest />,
          path: "/typing-test",
        },
        {
          element: <Games />,
          path: "/games",
        },
        {
          element: <Statistics />,
          path: "/statistics",
        },
        {
          element: <Satellite />,
          path: "/satellite",
        },
        {
          element: <Settings />,
          path: "/settings",
        },
        {
          element: <Information />,
          path: "/information",
        },
      ],
    },
  ]);
  return (
    // <div>
    <RouterProvider router={router} />
    // </div>
  );
}

export default App;
