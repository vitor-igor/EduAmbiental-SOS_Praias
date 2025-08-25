import logo from "../assets/logo.png";
import bgHeader from "../assets/bg-header.png";
import Button from "./Button";

export default function App() {
    return (
        <>
            <div className="relative w-full h-[450px]">
                <div className="absolute inset-0 -z-10">
                    <img
                        src={bgHeader}
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="absolute inset-0 bg-azul-escuro/65 z-0" />

                <div className="relative z-10 flex flex-col gap-2 items-center justify-center w-full h-full text-white p-8">
                    <img src={logo} alt="" className="w-[70px]" />

                    <h1 className="lg:text-5xl md:text-4xl text-2xl font-bold text-center font-poppins">
                        S.O.S Praias - João Pessoa
                    </h1>
                    <p>Descubra agora se sua praia está própria para banho!</p>

                    <Button text={"Ver mapa interativo"} route="mapa" />
                </div>
            </div>
        </>
    );
}
