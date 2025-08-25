export default function Button({ text = "Veja mais", route = false }) {
    if (route) {
        return (
            <a
                href={`#${route}`}
                className="inline-block bg-vermelho-claro p-4 rounded-lg mt-5 text-white w-fit text-center no-underline"
            >
                {text}
            </a>
        );
    }

    return (
        <button className="bg-vermelho-claro p-4 rounded-lg mt-5 text-white w-fit">
            {text}
        </button>
    );
}
