import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AUTHCONTEXTAPI } from "../../Context/AuthContext";

const NavMenu = () => {
  let { isAuth } = useContext(AUTHCONTEXTAPI);
  return (
    <ul className="flex gap-4 ">
      <li>
        <NavLink className={"hover:text-blue-600"} to={"/"}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink className={"hover:text-blue-600"} to={"/contactus"}>
          ContactUs
        </NavLink>
      </li>
      <li>
        <NavLink className={"hover:text-blue-600"} to={"/services"}>
          Services
        </NavLink>
      </li>

      {isAuth?.role == "admin" && (
        <li>
          <NavLink
            className={"hover:text-blue-600 font-semibold"}
            to={"/admin"}
          >
            Admin
          </NavLink>
        </li>
      )}
    </ul>
  );
};

export default NavMenu;
