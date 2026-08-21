import { Outlet } from "react-router-dom";
import Header from "../ui/Header";
import SideBar from "../ui/SideBar";

function AppLayout() {
  return (
    <div className="grid h-screen grid-cols-[16rem_1fr] grid-rows-[auto_1fr]">
      <aside className="row-span-2 border-r border border-gray-100 p-4 flex flex-col gap-8 ">
        <SideBar />
      </aside>

      <header className="border border-b  border-gray-100 p-4 ">
        <Header />
      </header>

      <main className="p-8 overflow-y-auto bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
