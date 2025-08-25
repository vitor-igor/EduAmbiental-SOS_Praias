import { useState } from "react";

export default function Filter({ praias = [], onFilter }) {
    const status = ["Todas", "Própria", "Atenção", "Imprópria"];
    const [filtroAtivo, setFiltroAtivo] = useState("Todas");

    const handleClick = (item) => {
        setFiltroAtivo(item);

        if (item === "Todas") {
            onFilter(praias);
            return;
        }

        const praiasFiltradas = praias.filter(
            (praia) => praia.status === item.toLowerCase()
        );
        onFilter(praiasFiltradas);
    };

    return (
        <div>
            <div className="filtros flex justify-self-center gap-8 p-3 bg-cinza w-fit rounded-2xl">
                {status.map((item, index) => (
                    <div
                        key={index}
                        className={`
                            p-2 rounded-xl cursor-pointer lg:text-xl md:text-md text-sm transition-colors duration-200 ease-in-out
                            ${
                                filtroAtivo === item
                                    ? "bg-azul-claro"
                                    : "bg-white hover:bg-azul-claro/50"
                            }
                        `}
                        onClick={() => handleClick(item)}
                    >
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
}
