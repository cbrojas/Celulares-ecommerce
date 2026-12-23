import {Navbar} from "../components/shared/Navbar.tsx"
import { Outlet } from "react-router";

export const RootLayout = () => {
  return (
  <div>
    <Navbar/>

    <Outlet/>

    <div>Footer</div>
  </div>
  );
};
