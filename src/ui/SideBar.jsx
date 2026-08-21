import { NavLink } from "react-router-dom";
import { IoIosHome } from "react-icons/io";
import { FaAddressBook } from "react-icons/fa";
import { MdCabin } from "react-icons/md";
import { PiUsersFill } from "react-icons/pi";
import { GrSettingsOption } from "react-icons/gr";
import Logo from "../images/logo.png";
function SideBar() {
  return (
    <>
      <div>
        <img src={Logo} alt="" />
      </div>
      <ul className="flex flex-col gap-8">
        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              ` rounded flex justify-start gap-2 items-center px-4 py-2 transition-all duration-300 ${
                isActive ? "bg-blue-700 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            <span>
              <IoIosHome size={25} />
            </span>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            className={({ isActive }) =>
              ` rounded flex justify-start gap-2 items-center px-4 py-2 transition-all duration-300 ${
                isActive ? "bg-blue-700 text-white" : "hover:bg-gray-100"
              }`
            }
            to="/bookings"
          >
            <span>
              <FaAddressBook size={20} />
            </span>
            Bookings
          </NavLink>
        </li>

        <li>
          <NavLink
            className={({ isActive }) =>
              ` rounded flex justify-start gap-2 items-center px-4 py-2 transition-all duration-300 ${
                isActive ? "bg-blue-700 text-white" : "hover:bg-gray-100"
              }`
            }
            to="/cabins"
          >
            <span>
              <MdCabin size={25} />
            </span>
            Cabins
          </NavLink>
        </li>

        <li>
          <NavLink
            className={({ isActive }) =>
              ` rounded flex justify-start gap-2 items-center px-4 py-2 transition-all duration-300 ${
                isActive ? "bg-blue-700 text-white" : "hover:bg-gray-100"
              }`
            }
            to="/users"
          >
            <span>
              <PiUsersFill size={25} />
            </span>
            Users
          </NavLink>
        </li>

        <li>
          <NavLink
            className={({ isActive }) =>
              ` rounded flex justify-start gap-2 items-center px-4 py-2 transition-all duration-300 ${
                isActive ? "bg-blue-700 text-white" : "hover:bg-gray-100"
              }`
            }
            to="/settings"
          >
            <span>
              <GrSettingsOption size={25} />
            </span>
            Settings
          </NavLink>
        </li>
      </ul>
    </>
  );
}
export default SideBar;
