import { Link } from "react-router-dom";
import "./Projetos.css";
import { Reveal } from "../../Components/Reveal/Reveal";
import { FaArrowRight } from "react-icons/fa6";

const projetos = [
    {
        imagem: "./loja_virtual.png",
        categoria: "E-commerce",
        titulo: "Loja Virtual Moderna",
        descricao:
            "Projeto focado em performance, UX e aumento de conversões.",
        arquivo: "/apresentavel/loja-virtual/index.html"
    },
    {
        imagem: "./imobiliaria.png",
        categoria: "Website",
        titulo: "Site para Imobiliária",
        descricao:
            "Website responsivo com busca inteligente e design premium.",
        arquivo: "/apresentavel/imobiliaria/index.html"
    },
    {
        imagem: "./painel_adm.png",
        categoria: "Sistema Web",
        titulo: "Dashboard Administrativo",
        descricao:
            "Painel para gestão de clientes, pedidos e indicadores.",
        arquivo: "/apresentavel/painel-adm/index.html"
    },
    {
        imagem: "./lading_page.png",
        categoria: "Landing Page",
        titulo: "Página de Alta Conversão",
        descricao:
            "Landing Page otimizada para campanhas de marketing.",
        arquivo: "/apresentavel/lading-page/index.html"
    },
    {
         imagem: "./agendamento.png",
        categoria: "Agendamento Online",
        titulo: "Site de Agendamento Online",
        descricao:
            "Sistema de agendamento online com integração de calendário e notificações.",
        arquivo: "/apresentavel/site-agendamento-fetec/index.html"
    },
    {
          imagem: "./advocacia.png",
        categoria: "Website advocacia",
        titulo: "Site para Escritório de Advocacia",
        descricao:
            "Website moderno e responsivo para escritório de advocacia, com informações sobre serviços e equipe.",
        arquivo: "/apresentavel/site-advocacia-fetec/index.html"
    },    {
          imagem: "./agendamento_medico.png",
        categoria: "Agendamento Médico",
        titulo: "Sistema de Agendamento Médico",
        descricao:
            "Plataforma completa para agendamento de consultas e exames.",
        arquivo: "/apresentavel/site-agendamento-medico/index.html"
    }
    ,{
        imagem: "./doceria.png",
        categoria: "E-commerce",
        titulo: "Loja Virtual de Doceria",
        descricao:
            "Site de e-commerce para venda de produtos de doceria artesanal.",
        arquivo: "/apresentavel/doce_encanto/index.html"
    },
    


];

export const Projetos = () => {
    return (
        <section className="projects">

            <Reveal className="projects-header">

                <span>PORTFÓLIO</span>

                <h2>Projetos em Destaque</h2>

                <p>
                    Alguns exemplos do padrão de qualidade que buscamos
                    entregar em cada projeto.
                </p>

            </Reveal>

            <div className="projects-grid">

                {projetos.map((projeto, index) => (

                    <Reveal className="project-card" key={index} delay={(index % 3) * 90} spotlight>

                        <div className="project-media">
                            <img
                                src={projeto.imagem}
                                alt={projeto.titulo}
                                loading="lazy"
                                decoding="async"
                                width={800}
                                height={450}
                            />
                            <div className="project-overlay" aria-hidden="true">
                                <span className="project-overlay-title">{projeto.titulo}</span>
                                <span className="project-overlay-arrow">
                                    <FaArrowRight />
                                </span>
                            </div>
                        </div>

                        <div className="project-content">

                            <small>{projeto.categoria}</small>

                            <h3>{projeto.titulo}</h3>
                            <p>{projeto.descricao}</p>
                            <Link to={projeto.arquivo} target="_blank">
                                <button>
                                    Ver Projeto
                                    <FaArrowRight />
                                </button>
                            </Link>


                        </div>

                    </Reveal>

                ))}

            </div>

        </section>
    );
};