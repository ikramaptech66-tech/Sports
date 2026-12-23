import { Link } from "react-router-dom";

function Navbar() {
    return (
       <>
         <nav className="navbar navbar-expand-lg bg-secondary navbar-dark sticky-top py-lg-0 px-lg-5 wow fadeIn" data-wow-delay="0.1s">
        <Link to="/" className="navbar-brand d-flex align-items-center ms-4 ms-lg-0">
            <img className="img-fluid" src="img/logo.png" alt="" style={{height: "60px"}} />
            <h2 className="text-primary ms-2 mb-0">Aurelia FC</h2>
        </Link>
        <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto p-4 p-lg-0">
                <Link to="/" className="nav-item nav-link active">Home</Link>
                <Link to="about" className="nav-item nav-link">About</Link>
                <Link to="match" className="nav-item nav-link">Matches</Link>
                <Link to="team" className="nav-item nav-link">Players</Link>
                <div className="nav-item dropdown">
                    <Link to="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</Link>
                    <div className="dropdown-menu m-0">
                        <Link to="highlight" className="dropdown-item">Highlights</Link>
                        <Link to="event" className="dropdown-item">Club Events</Link>
                        <Link to="404" className="dropdown-item">404 Page</Link>
                    </div>
                </div>
                <Link to="contact" className="nav-item nav-link">Contact</Link>
            </div>
            <Link to="" className="btn btn-primary py-2 px-lg-4 d-none d-lg-block">Buy Ticket<i className="fa fa-arrow-right ms-2"></i></Link>
        </div>
    </nav>
        </>
    )
}

export default Navbar;