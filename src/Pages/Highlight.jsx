function Highlight() {
    return (
       <>
       <div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
            <div className="page-header-text d-inline-block rounded m-4 p-4 m-lg-5 p-lg-5">
                <h1 className="display-1 text-white mb-3 animated slideInDown">Highlights</h1>
                <nav aria-label="breadcrumb animated slideInDown">
                    <ol className="breadcrumb justify-content-center mb-0">
                        <li className="breadcrumb-item"><a className="text-white" href="#">Home</a></li>
                        <li className="breadcrumb-item"><a className="text-white" href="#">Pages</a></li>
                        <li className="breadcrumb-item text-primary active" aria-current="page">Highlights</li>
                    </ol>
                </nav>
            </div>
        </div>
    </div>



    <div className="container-fluid py-5">
        <div className="container">
            <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: "500px"}}>
                <p className="d-inline-block bg-secondary rounded text-primary py-2 px-3 mb-3">Highlights</p>
                <h1 className="display-5">Relive the Moments That Matter</h1>
            </div>
            <div className="row g-4">
                <div className="col-lg-3 col-md-6 wow fadeIn" data-wow-delay="0.1s">
                    <div className="highlight-item position-relative overflow-hidden rounded mb-2">
                        <img className="img-fluid w-100" src="img/highlight-1.jpg" alt="" />
                        <a className="highlight-overlay text-decoration-none" href="">
                            <small>January 01, 2045</small>
                            <h4 className="lh-base text-white mb-3">A Dramatic Night in Madrid</h4>
                            <span className="btn btn-square btn-primary"><i className="fa fa-arrow-right"></i></span>
                        </a>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeIn" data-wow-delay="0.3s">
                    <div className="highlight-item position-relative overflow-hidden rounded mb-2">
                        <img className="img-fluid w-100" src="img/highlight-2.jpg" alt="" />
                        <a className="highlight-overlay text-decoration-none" href="">
                            <small>January 01, 2045</small>
                            <h4 className="lh-base text-white mb-3">Three Goals. Three Points.</h4>
                            <span className="btn btn-square btn-primary"><i className="fa fa-arrow-right"></i></span>
                        </a>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeIn" data-wow-delay="0.5s">
                    <div className="highlight-item position-relative overflow-hidden rounded mb-2">
                        <img className="img-fluid w-100" src="img/highlight-3.jpg" alt="" />
                        <a className="highlight-overlay text-decoration-none" href="">
                            <small>January 01, 2045</small>
                            <h4 className="lh-base text-white mb-3">The Lions Roar at Home</h4>
                            <span className="btn btn-square btn-primary"><i className="fa fa-arrow-right"></i></span>
                        </a>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeIn" data-wow-delay="0.7s">
                    <div className="highlight-item position-relative overflow-hidden rounded mb-2">
                        <img className="img-fluid w-100" src="img/highlight-4.jpg" alt="" />
                        <a className="highlight-overlay text-decoration-none" href="">
                            <small>January 01, 2045</small>
                            <h4 className="lh-base text-white mb-3">A Stunning European Comeback</h4>
                            <span className="btn btn-square btn-primary"><i className="fa fa-arrow-right"></i></span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
       </>
    );
}

export default Highlight;