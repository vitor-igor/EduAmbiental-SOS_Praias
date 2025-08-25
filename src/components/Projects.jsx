export default function Projects({ title, description, image = false, link }) {
    return (
        <a
            href={link}
            target="_blank"
            className="relative w-full rounded-2xl overflow-hidden shadow-[rgba(0,0,0,0.25)_0px_25px_50px_-12px] cursor-pointer"
        >
            {image && (
                <img
                    src={image}
                    alt={`Imagem da notícia: ${title}`}
                    className="w-full max-h-40 md:h-56 lg:h-64 object-cover"
                />
            )}

            <div className="absolute inset-0 bg-azul-escuro/70" />

            <div className="absolute inset-0 flex flex-col justify-center p-5 text-white">
                <h1 className="font-bold text-xl pb-2">{title}</h1>
                <p className="leading-relaxed">{description}</p>
            </div>
        </a>
    );
}
