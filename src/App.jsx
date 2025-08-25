import "./App.css";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import boia from "./assets/boia.png";
import FormDenuncia from "./components/FormDenuncia";
import Footer from "./components/Footer";
import Button from "./components/Button";
import News from "./components/News";
import Projects from "./components/Projects";
import Ranking from "./components/Ranking";
import Filtro from "./components/Filter";
import { useState } from "react";
import Map from "./components/Map";

function App() {
    const news = [
        {
            title: "Mancha no mar",
            description:
                "Sudema identifica contaminação e características de mangue na mancha no mar de João Pessoa",
            image: "https://cdn.jornaldaparaiba.com.br/img/inline/180000/900x0/Sudema-investiga-causas-de-mancha-escura-no-mar-en0018905100202503171818-8.webp?fallback=https%3A%2F%2Fcdn.jornaldaparaiba.com.br%2Fimg%2Finline%2F180000%2FSudema-investiga-causas-de-mancha-escura-no-mar-en0018905100202503171818.jpg%3Fxid%3D1114468&xid=1114468",
            link: "https://jornaldaparaiba.com.br/meio-ambiente/sudema-identifica-contaminacao-e-caracteristicas-de-mangue-na-mancha-no-mar-de-joao-pessoa",
        },
        {
            title: "Praias impróprias?",
            description:
                "Litoral da Paraíba tem três trechos de praias impróprios para banho",
            image: "https://s2-g1.glbimg.com/TiP4VlP2rTeGQ68jPVB1KD3rwbQ=/0x0:1600x900/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2018/K/s/fpcX8iQsWqQZPschyTqw/praia1.jpg",
            link: "https://g1.globo.com/pb/paraiba/noticia/2025/06/28/litoral-da-paraiba-tem-tres-trechos-de-praias-improprios-para-banho.ghtml",
        },
        {
            title: "Esgoto na praia",
            description:
                "Esgoto na praia: veja quais estabelecimentos foram autuados e embargados na orla de João Pessoa",
            image: "https://cdn.jornaldaparaiba.com.br/img/inline/170000/900x0/Fiscalizacao-flagra-mais-quatro-estabelecimentos-c0017275600202405131852-8.webp?fallback=https%3A%2F%2Fcdn.jornaldaparaiba.com.br%2Fimg%2Finline%2F170000%2FFiscalizacao-flagra-mais-quatro-estabelecimentos-c0017275600202405131852.jpg%3Fxid%3D1051181&xid=1051181",
            link: "https://jornaldaparaiba.com.br/politica/conversa-politica/esgoto-na-praia-veja-quais-estabelecimentos-orla-de-joao-pessoa",
        },
    ];

    const projects = [
        {
            title: "Praia Limpa",
            description:
                "Projeto Praia Limpa atua no Conde e em João Pessoa neste fim de semana",
            image: "https://paraiba.pb.gov.br/noticias/projeto-praia-limpa-atua-no-conde-e-em-joao-pessoa-neste-fim-de-semana/praia-limpa-busto-tamandare-31.jpeg/@@images/7be50e35-3590-4f64-a2d6-d589923db406.jpeg",
            link: "https://paraiba.pb.gov.br/noticias/projeto-praia-limpa-atua-no-conde-e-em-joao-pessoa-neste-fim-de-semana",
        },
        {
            title: "Mares Sem Plástico",
            description:
                "Projeto de extensão da UFPB fomenta educação ambiental com ações de limpeza nas praias de João Pessoa",
            image: "https://www.ufpb.br/ufpb/contents/noticias/projeto-de-extensao-da-ufpb-fomenta-educacao-ambiental-com-acoes-de-limpeza-nas-praias-de-joao-pessoa/msp-251.jpg",
            link: "https://www.ufpb.br/ufpb/contents/noticias/projeto-de-extensao-da-ufpb-fomenta-educacao-ambiental-com-acoes-de-limpeza-nas-praias-de-joao-pessoa",
        },
        {
            title: "Praia Viva",
            description: "Rede Paraíba celebra cuidado com o litoral em 2025",
            image: "https://s2-redeglobo.glbimg.com/cmEekEWra30TbHNJHlsE59DgsYE=/0x0:475x315/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_b58693ed41d04a39826739159bf600a0/internal_photos/bs/2025/t/e/tUZjYERAm0FVgNO3wAIw/whatsapp-image-2025-02-20-at-17.53.14.jpeg",
            link: "https://redeglobo.globo.com/tvcabobranco/comercial/noticia/projeto-praia-viva-rede-paraiba-celebra-cuidado-com-o-litoral-em-2025.ghtml",
        },
    ];

    const praias = [
        {
            classificacao: 1,
            praia: "Praia de Manaíra",
            status: "imprópria",
            atualizacao: "13/08/2025",
            lat: -7.1065,
            lng: -34.8256,
        },
        {
            classificacao: 2,
            praia: "Praia da Penha",
            status: "imprópria",
            atualizacao: "12/08/2025",
            lat: -7.1856,
            lng: -34.7925,
        },
        {
            classificacao: 3,
            praia: "Praia de Tambaú",
            status: "atenção",
            atualizacao: "12/08/2025",
            lat: -7.1147,
            lng: -34.8193,
        },
        {
            classificacao: 4,
            praia: "Praia do Seixas",
            status: "atenção",
            atualizacao: "13/08/2025",
            lat: -7.1517,
            lng: -34.7963,
        },
        {
            classificacao: 5,
            praia: "Praia de Jacarapé",
            status: "atenção",
            atualizacao: "12/08/2025",
            lat: -7.1738,
            lng: -34.7967,
        },
        {
            classificacao: 6,
            praia: "Praia de Cabo Branco",
            status: "própria",
            atualizacao: "12/08/2025",
            lat: -7.1353,
            lng: -34.8093,
        },
        {
            classificacao: 7,
            praia: "Praia do Bessa",
            status: "própria",
            atualizacao: "13/08/2025",
            lat: -7.0792,
            lng: -34.8329,
        },
        {
            classificacao: 8,
            praia: "Praia do Farol",
            status: "própria",
            atualizacao: "13/08/2025",
            lat: -7.1528,
            lng: -34.7936,
        },
        {
            classificacao: 9,
            praia: "Praia do Sol",
            status: "própria",
            atualizacao: "13/08/2025",
            lat: -7.1785,
            lng: -34.7958,
        },
    ];

    const [praiasFiltradas, setPraiasFiltradas] = useState(praias);

    return (
        <div className="font-opensans">
            <NavBar />
            <Header />

            <div className="content lg:p-10 p-0">
                <div className="grid lg:grid-cols-2 lg:gap-20 text-left">
                    <div className="sobre p-6">
                        <h1 className="font-poppins text-3xl text-azul-excuro pb-3">
                            Sobre o projeto
                        </h1>
                        <div className="flex">
                            <img src={boia} alt="" className="h-[70px]" />
                            <p className="text-justify lg:text-xl">
                                Já pensou em descubrir se a água de uma praia em
                                Jampa está imprópria ou própria para banho de
                                forma rápida e simples?
                                <br />
                                Conheça a S.O.S Praias! Contamos com dados
                                atualizados semanalmente, de acordo com os
                                relatórios de balneabilidade da SUDEMA
                                (Superintendência de Administração do Meio
                                Ambiente), para facilitar o acompanhamento da
                                qualidade da água das praias para todo o público
                                regional e turístico.
                            </p>
                        </div>
                    </div>

                    <div className="denuncia p-6">
                        <h1 className="font-poppins text-3xl text-azul-excuro pb-3">
                            Denúncia Cidadã
                        </h1>
                        <FormDenuncia />
                    </div>
                </div>

                <div className="mapa pb-5" id="mapa">
                    <h1 className="font-poppins text-3xl text-azul-excuro pb-3">
                        Mapa Interativo
                    </h1>
                    <Filtro praias={praias} onFilter={setPraiasFiltradas} />
                    <Map praias={praiasFiltradas} />
                </div>

                <div className="ranking">
                    <h1 className="font-poppins text-3xl text-azul-excuro pb-3">
                        Ranking
                    </h1>
                    {praias.length > 0 ? (
                        <div className="grid lg:grid-cols-3 gap-10 justify-self-center">
                            {" "}
                            {praias.map((item) => (
                                <Ranking
                                    key={item.classificacao}
                                    classificacao={item.classificacao}
                                    praia={item.praia}
                                    status={item.status}
                                    atualizacao={item.atualizacao}
                                />
                            ))}{" "}
                        </div>
                    ) : (
                        <p>Sem novos rankings!</p>
                    )}
                </div>

                <div className="grid lg:grid-cols-2 lg:gap-20">
                    <div className="noticias p-6">
                        <h1 className="font-poppins text-3xl text-azul-excuro pb-3 text-left">
                            Notícias
                        </h1>
                        {news.length > 0 ? (
                            <div className="flex flex-col gap-5">
                                {" "}
                                {news.map((item, index) => (
                                    <News
                                        key={index}
                                        title={item.title}
                                        description={item.description}
                                        image={item.image}
                                        link={item.link}
                                    />
                                ))}{" "}
                            </div>
                        ) : (
                            <p>Sem novas notícias!</p>
                        )}
                        <Button />
                    </div>

                    <div className="projetos p-6">
                        <h1 className="font-poppins text-3xl text-azul-excuro pb-3 text-left">
                            Projetos
                        </h1>
                        {projects.length > 0 ? (
                            <div className="flex flex-col gap-5">
                                {" "}
                                {projects.map((item, index) => (
                                    <Projects
                                        key={index}
                                        title={item.title}
                                        description={item.description}
                                        image={item.image}
                                        link={item.link}
                                    />
                                ))}{" "}
                            </div>
                        ) : (
                            <p>Sem novos projetos!</p>
                        )}
                        <Button />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default App;
