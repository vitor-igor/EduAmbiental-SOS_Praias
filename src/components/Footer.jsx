import { FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";

export default function Footer() {
    return (
        <div className="bg-azul-escuro text-white p-8">
            <div className="flex gap-8 justify-center pb-3">
                <FaFacebook className="cursor-pointer" />
                <ImLinkedin className="cursor-pointer" />
                <FaYoutube className="cursor-pointer" />
                <FaInstagram className="cursor-pointer" />
            </div>
            <p>&copy; 2025 S.O.S Praias - João Pessoa. Todos os direitos reservados.</p>
        </div>
    )
}