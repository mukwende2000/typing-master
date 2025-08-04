import { Outlet } from "react-router-dom";
import Navigation from "../shared/Navigation";

function RootLayout() {
  return (
    <div className="flex gap-5 m-auto w-3/6 h-[80vh] p-2 rounded-3xl bg-purple-900">
      <main className="basis-full p-3 rounded-3xl bg-green-500">
        <Outlet />
      </main>
      <Navigation />
    </div>
  );
}

export default RootLayout;
