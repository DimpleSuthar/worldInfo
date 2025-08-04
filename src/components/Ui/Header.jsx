import { NavLink } from "react-router-dom";

export default function Header() {
    return (
        <header >
            <div className="container">
            <div className="grid navbar-grid">
                <div className="logo">
                    <NavLink className="header-link" to='/'>
                        <h1>WorldAtlas</h1>
                    </NavLink>
                </div>
                <nav >
                    <ul>
                        <li>
                            <NavLink className="header-link" to='/'>Home</NavLink>
                        </li>
                        <li>

                            <NavLink className="header-link" to='/about'>About</NavLink>
                        </li>
                        <li>
                            <NavLink className="header-link" to='/contact'>Contact</NavLink>

                        </li>
                        <li>

                            <NavLink className="header-link" to='/country'>Country</NavLink>
                        </li>
                    </ul>
                </nav>
            </div>

</div>
        </header>
    )


}