export default function News({ title, description, image = false, link }) {
    return (
        <a href={link} target="_blank" className="flex rounded-2xl shadow-[rgba(0,0,0,0.5)_0px_25px_50px_-12px] cursor-pointer">
            <div className="max-w-[40%] min-h-40">
                {image && (
                    <img
                        src={image}
                        alt={`Imagem da nóticia:${title}`}
                        className="w-full h-full object-cover rounded-2xl"
                    />
                )}
            </div>
            <div className="flex flex-col justify-center p-3 text-azul-escuro">
                <h1 className="font-bold text-xl pb-2">{title}</h1>
                <p>{description}</p>
            </div>
        </a>
    );
}
