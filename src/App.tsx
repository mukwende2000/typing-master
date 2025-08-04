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

function App() {
  const router = createBrowserRouter([
    {
      element: <RootLayout />,
      path: "/",
      children: [
        {
          element: <Course />,
          path: "/",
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
