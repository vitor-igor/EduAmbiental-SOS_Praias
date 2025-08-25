import { useState } from "react";
import Button from "./Button";
import { MdOutlineDriveFolderUpload } from "react-icons/md";

export default function FormDenuncia() {
    const [denuncia, setDenuncia] = useState("");
    const [files, setFiles] = useState([]);

    const [ bancoDenuncias, setBancoDenuncias ] = useState([])

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        setFiles((prev) => [...prev, ...selectedFiles]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const novaDenuncia = {
            id: Date.now(),
            texto: denuncia,
            arquivos: files,
            data: new Date().toLocaleDateString(),
        };

        setBancoDenuncias((prevBancoDenuncias) => [...prevBancoDenuncias, novaDenuncia]);
        setDenuncia("");
        setFiles([]);

        alert("Obrigado pela sua denúncia! Ela será devidamente analisada e enviada para especialistas da SUDEMA.");
    };

    return (
        <div className="bg-azul-claro rounded-lg p-6 w-full mx-auto">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <label className="text-gray-800 font-medium leading-relaxed text-justify">
                    Conte-nos se você viu algo que impossibilita o banho nas
                    praias de João Pessoa:
                </label>

                <textarea
                    placeholder="Conte-nos sobre o problema..."
                    className="w-full min-h-[120px] p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    name="denuncia"
                    onChange={(e) => setDenuncia(e.target.value)}
                    value={denuncia}
                    required
                />

                <label className="flex items-center gap-2 bg-blue-200 text-blue-900 px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-300 w-fit">
                    <MdOutlineDriveFolderUpload />
                    <span>Anexar foto ou vídeo</span>
                    <input
                        type="file"
                        accept="image/*,video/*"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </label>

                {files.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {files.map((file, index) => (
                            <div key={index} className="max-w-20 h-20 relative">
                                {file.type.startsWith("image/") ? (
                                    <img
                                        src={URL.createObjectURL(file)}
                                        alt={`preview-${index}`}
                                        className="w-full h-full object-cover rounded-lg border"
                                    />
                                ) : (
                                    <video
                                        src={URL.createObjectURL(file)}
                                        className="w-full h-full object-cover rounded-lg border"
                                        controls
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                )}

                <Button type={"submit"} text={"Enviar denúncia"} />
            </form>
        </div>
    );
}
