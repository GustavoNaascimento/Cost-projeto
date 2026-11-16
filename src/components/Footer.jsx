import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa"

function Footer() {
    return(
        <footer>
            <div id="rodape">
                <p><span>Costs</span>&copy; 2026</p>
                <ul id="social-midias">
                    <li className="icons-svg"><FaInstagram /></li>
                    <li className="icons-svg"><FaGithub /></li>
                    <li className="icons-svg"><FaLinkedin /></li>
                </ul>
            </div>
        </footer>
    )
}

export default Footer