import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

export default function Layout() {
  return (
    <>
      <Navbar />
      {/* routing here*/}
      <div className="pt-18">
        <Outlet />
     
      </div>
         <Footer/>
    </>
  );
}