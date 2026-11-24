import { Outlet } from "react-router";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../Footer/Footer";

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main className="grow pt-20">
        <Outlet />
      </main>
      <Footer/>
    </>
  );
};

export default MainLayout;