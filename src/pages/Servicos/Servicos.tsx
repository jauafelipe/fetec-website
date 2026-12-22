import { Link } from "react-router-dom";
import "./Servicos.css";
import { Reveal } from "../../Components/Reveal/Reveal";
import {
    FaLaptopCode,
    FaShoppingCart,
    FaRocket,
    FaServer,
    FaMobileAlt,
    FaTools,
    FaArrowRight
} from "react-icons/fa";

const services = [
    {
        icon: <FaLaptopCode />,
        title: "Website Institucional",
        desc: "Sites modernos para fortalecer sua marca e gerar credibilidade."
    },
    {
        icon: <FaShoppingCart />,
        title: "Lojas Virtuais",
        desc: "E-commerces completos com foco em vendas e experiência do usuário."
    },
    {
        icon: <FaRocket />,
        title: "Landing Pages",
        desc: "Páginas desenvolvidas para converter visitantes em clientes."
    },
    {
        icon: <FaServer />,
        title: "Sistemas Web",
        desc: "Sistemas personalizados para automatizar processos."
    },
    {
        icon: <FaMobileAlt />,
        title: "Sites Responsivos",
        desc: "Layouts adaptados para computadores, tablets e celulares."
    },
    {
        icon: <FaTools />,
        title: "Suporte & Manutenção",
        desc: "Atualizações, melhorias e suporte contínuo."
    }
];

export default function Servicos() {

    return (

        <main className="services-page">

            <Reveal as="section" className="services-hero">

                <span>NOSSOS SERVIÇOS</span>

                <h1>
                    Soluções digitais
                    <br />
                    para empresas que querem crescer.
                </h1>

                <p>
                    Desenvolvemos websites, lojas virtuais e sistemas modernos,
                    focados em desempenho, design e resultados.
                </p>

                <Link to="/contato" className="btn-primary">
                    Solicitar orçamento
                    <FaArrowRight />
                </Link>

            </Reveal>

            <section className="services-grid">

                {services.map((service, index) => (

                    <Reveal as="article" className="service-card" key={index} delay={index * 90} spotlight>

                        <div className="icon">

                            {service.icon}

                        </div>

                        <h2>{service.title}</h2>

                        <p>{service.desc}</p>

                    </Reveal>

                ))}
            </section>

            <section className="workflow">

                <Reveal as="h2">Como trabalhamos</Reveal>

                <div className="steps">

                    <Reveal delay={0} spotlight>
                        <span>01</span>
                        <h3>Planejamento</h3>
                    </Reveal>

                    <Reveal delay={90} spotlight>
                        <span>02</span>
                        <h3>Design</h3>
                    </Reveal>

                    <Reveal delay={180} spotlight>
                        <span>03</span>
                        <h3>Desenvolvimento</h3>
                    </Reveal>

                    <Reveal delay={270} spotlight>
                        <span>04</span>
                        <h3>Entrega</h3>
                    </Reveal>

                </div>

            </section>

            <Reveal as="section" className="cta-service" spotlight>

                <h2>Pronto para tirar sua ideia do papel?</h2>

                <p>
                    Vamos construir um projeto moderno e profissional para o seu negócio.
                </p>

                <a
                    href="https://wa.me/5585991248809"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                >
                    Falar conosco
                    <FaArrowRight />
                </a>

            </Reveal>

        </main>

    );

}