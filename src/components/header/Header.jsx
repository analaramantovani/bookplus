
export default function Header() {
    return (
        <div>
            <h1>BOOKPLUS</h1>
            <div>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <a className="nav-link" aria-current="page" href="#">Catálogo</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">Lançamentos</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">Mais Vendidos</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link " aria-disabled="true">Login Admin</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>

        </div>
    )
}