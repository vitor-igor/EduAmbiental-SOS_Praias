import logo from '../assets/logo.png'
import { FaUser } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";

export default function NavBar() {
    return (
        <div className="bg-azul-escuro text-white flex justify-between h-[92px] lg:pl-10 lg:pr-10 pl-5 pr-5">
            <div className="flex lg:gap-5 gap-2 justify-items-center items-center">
                <img src={logo} alt="" className="w-[65px]" />
                <h1 className="font-bold font-poppins">S.O.S. Praias - João Pessoa</h1>
            </div>
            <div className="flex gap-5 h-15">
                <FaUser className="h-full cursor-pointer" />
                <FiMenu className="h-full cursor-pointer" />
            </div>
        </div>
    )
}