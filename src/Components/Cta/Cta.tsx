import { Link } from "react-router-dom";
import "./Cta.css";
import { Reveal } from "../Reveal/Reveal";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa6";

export const Cta = () => {
    return (
        <section className="cta">

            <Reveal className="cta-card" spotlight>

                <span className="cta-badge">
                    Vamos conversar
                </span>

                <h2>
                    Vamos transformar sua ideia
                    <br />
                    em realidade?
                </h2>

                <p>
                    Seja um website institucional, loja virtual ou sistema
                    personalizado, estamos prontos para desenvolver uma solução
                    moderna para o seu negócio.
                </p>

                <div className="cta-buttons">

                  <Link to="/contato" className="btn-primary">
                    Solicitar orçamento
                    <FaArrowRight />
                    </Link>
                   
                    <a
                        href="https://wa.me/5585991248809"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                    >
                        <FaWhatsapp />
                        Falar no WhatsApp
                    </a>

                </div>

            </Reveal>

        </section>
    );
};