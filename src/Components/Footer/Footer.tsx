import { Link } from "react-router-dom";
import "./Footer.css";
import { Reveal } from "../Reveal/Reveal";
import {
    FaInstagram,
    FaWhatsapp,
    FaGithub,
    FaLinkedin
} from "react-icons/fa";

export const Footer = () => {
    return (
        <footer className="footer">

            <Reveal className="footer-container">

                {/* Empresa */}
                <div className="footer-brand">

                    <div className="footer-logo">
                        <img src="/logo.svg" alt="Logo da FeTect" />
                        <span className="logo-name">
                            Fe<em>Tect</em>
                        </span>
                    </div>

                    <h2>Sua ideia. Nossa tecnologia.</h2>

                    <p>
                        Desenvolvemos websites modernos,
                        lojas virtuais e soluções digitais
                        para empresas que desejam crescer.
                    </p>

                </div>

                {/* Links */}
                <div className="footer-links">

                    <div>
                        <h3>Navegação</h3>

                        <Link to="/">Início</Link>
                        <Link to="/servicos">Serviços</Link>
                        <Link to="/projetos">Projetos</Link>
                        <Link to="/contato">Contato</Link>
                    </div>

                    <div>
                        <h3>Serviços</h3>

                        <Link to="/servicos">Websites</Link>
                        <Link to="/servicos">Landing Pages</Link>
                        <Link to="/servicos">Lojas Virtuais</Link>
                        <Link to="/servicos">Sistemas Web</Link>
                    </div>

                    <div>
                        <h3>Contato</h3>

                        <a href="https://wa.me/5585991248809" target="_blank" rel="noopener noreferrer">
                            WhatsApp: (85) 99124-8809
                        </a>
                        <a href="https://instagram.com/fetect_sys" target="_blank" rel="noopener noreferrer">
                            Instagram
                        </a>
                        <a href="mailto:fefodev@gmail.com">fefodev@gmail.com</a>
                    </div>

                </div>

            </Reveal>

            <div className="footer-bottom">

                <p>
                    © 2026 FeTect. Todos os direitos reservados.
                </p>

                <div className="socials">

                    <a href="https://instagram.com/fetect_sys" target="_blank" rel="noopener noreferrer" aria-label="Instagram da FeTect">
                        <FaInstagram />
                    </a>

                    <a href="https://wa.me/5585991248809" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da FeTect">
                        <FaWhatsapp />
                    </a>

                    <a href="https://www.linkedin.com/in/jau%C3%A3-felipe-bb2b322ab/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <FaLinkedin />
                    </a>

                    <a href="https://github.com/jauafelipe" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <FaGithub />
                    </a>

                </div>

            </div>

        </footer>
    );
};
