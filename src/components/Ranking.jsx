export default function Ranking({ classificacao, praia, status, atualizacao }) {
    const colors = {
        imprópria: "bg-vermelho-escuro",
        atenção: "bg-amarelo",
        própria: "bg-verde",
    };

    const colorClass = colors[status] || "bg-cinza";

    return (
        <div className="flex gap-3 rounded-2xl shadow-[rgba(0,0,0,0.25)_0px_25px_50px_-12px] p-3 w-fit">
            <div
                className={`classificacao ${colorClass} text-white rounded-lg w-10 h-10 flex items-center justify-center`}
            >
                <p>{classificacao}</p>
            </div>

            <div className="info flex flex-col gap-2 p-2 text-left">
                <h1 className="text-lg font-bold">{praia}</h1>
                <div
                    className={`${colorClass}  text-white p-2 pl-5 pr-5 rounded-lg w-[130px] text-center`}
                >
                    <p>{status.toUpperCase()}</p>
                </div>
                <p>Última atualização: {atualizacao}</p>
            </div>
        </div>
    );
}
