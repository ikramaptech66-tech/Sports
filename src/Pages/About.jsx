function About() {
    return (
        <>
         <div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
            <div className="page-header-text d-inline-block rounded m-4 p-4 m-lg-5 p-lg-5">
                <h1 className="display-1 text-white mb-3 animated slideInDown">About</h1>
                <nav aria-label="breadcrumb animated slideInDown">
                    <ol className="breadcrumb justify-content-center mb-0">
                        <li className="breadcrumb-item"><a className="text-white" href="#">Home</a></li>
                        <li className="breadcrumb-item"><a className="text-white" href="#">Pages</a></li>
                        <li className="breadcrumb-item text-primary active" aria-current="page">About</li>
                    </ol>
                </nav>
            </div>
        </div>
    </div>
    
    <div className="container-fluid py-5">
        <div className="container">
            <div className="row g-5">
                <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
                    <img className="img-fluid w-100 h-100 rounded" src="img/about.jpg" alt="" />
                </div>
                <div className="col-lg-6 wow fadeIn" data-wow-delay="0.2s">
                    <h6 className="d-inline-block bg-secondary rounded text-primary py-2 px-3 mb-3">About Us</h6>
                    <h1 className="display-5">More Than a Football Club</h1>
                    <p className="fs-4 text-muted mb-4">Founded in 1912</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis, ut rhoncus odio. Donec tellus dolor, finibus eu vulputate ut, finibus eu nisi. Mauris id urna varius, dapibus libero et, mattis nisi. Aliquam laoreet, elit rhoncus malesuada dapibus, tortor metus efficitur quam, viverra fermentum est est egestas nisi.</p>
                    <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis, ut rhoncus odio. Donec tellus dolor, finibus eu vulputate ut, finibus eu nisi. Mauris id urna varius, dapibus libero et, mattis nisi.</p>
                    <div className="row g-4 pt-2">
                        <div className="col-sm-6 wow fadeIn" data-wow-delay="0.3s">
                            <div className="h-100">
                                <h3>Achievements</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis, ut rhoncus odio.</p>
                                <p className="text-white"><i className="fa fa-check text-primary me-2"></i>7 League Titles</p>
                                <p className="text-white"><i className="fa fa-check text-primary me-2"></i>4 Domestic Cups</p>
                                <p className="text-white mb-0"><i className="fa fa-check text-primary me-2"></i>2 European Trophies</p>
                            </div>
                        </div>
                        <div className="col-sm-6 wow fadeIn" data-wow-delay="0.4s">
                            <div className="h-100 bg-primary rounded text-center p-4">
                                <p className="fs-5 text-white">A Legacy of Passion, Pride & Ambition. One Badge. One Family. One Unbreakable Spirit.</p>
                                <a className="btn btn-dark py-2 px-4" href="">Join Now</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
   


    <div className="container-fluid py-5">
        <div className="container">
            <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: "500px"}}>
                <p className="d-inline-block bg-secondary rounded text-primary py-2 px-3 mb-3">Our Players</p>
                <h1 className="display-5">Meet the Golden Lions</h1>
            </div>
            <div className="row g-4">
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="team-item">
                        <div className="team-img position-relative overflow-hidden rounded-top">
                            <img className="img-fluid w-100" src="img/team-1.jpg" alt=""/>
                            <div className="team-social">
                                <a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-x-twitter"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-bottom text-center p-4">
                            <h4>Luca Moretti</h4>
                            <span>Goalkeeper</span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="team-item">
                        <div className="team-img position-relative overflow-hidden rounded-top">
                            <img className="img-fluid w-100" src="img/team-2.jpg" alt="" />
                            <div className="team-social">
                                <a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-x-twitter"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-bottom text-center p-4">
                            <h4>Matteo Ricci</h4>
                            <span>Defender</span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="team-item">
                        <div className="team-img position-relative overflow-hidden rounded-top">
                            <img className="img-fluid w-100" src="img/team-3.jpg" alt="" />
                            <div className="team-social">
                                <a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-x-twitter"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-bottom text-center p-4">
                            <h4>Jonas Keller</h4>
                            <span>Defender</span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
                    <div className="team-item">
                        <div className="team-img position-relative overflow-hidden rounded-top">
                            <img className="img-fluid w-100" src="img/team-4.jpg" alt=""/>
                            <div className="team-social">
                                <a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-x-twitter"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-bottom text-center p-4">
                            <h4>Adrian Costa</h4>
                            <span>Midfielder</span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="team-item">
                        <div className="team-img position-relative overflow-hidden rounded-top">
                            <img className="img-fluid w-100" src="img/team-5.jpg" alt=""/>
                            <div className="team-social">
                                <a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-x-twitter"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-bottom text-center p-4">
                            <h4>Marco Bellini</h4>
                            <span>Midfielder</span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="team-item">
                        <div className="team-img position-relative overflow-hidden rounded-top">
                            <img className="img-fluid w-100" src="img/team-6.jpg" alt=""/>
                            <div className="team-social">
                                <a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-x-twitter"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-bottom text-center p-4">
                            <h4>Elias Novak</h4>
                            <span>Forward</span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="team-item">
                        <div className="team-img position-relative overflow-hidden rounded-top">
                            <img className="img-fluid w-100" src="img/team-7.jpg" alt=""/>
                            <div className="team-social">
                                <a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-x-twitter"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-bottom text-center p-4">
                            <h4>Leonardo Bianchi</h4>
                            <span>Forward</span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
                    <div className="team-item">
                        <div className="team-img position-relative overflow-hidden rounded-top">
                            <img className="img-fluid w-100" src="img/team-8.jpg" alt=""/>
                            <div className="team-social">
                                <a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-x-twitter"></i></a>
                                <a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-bottom text-center p-4">
                            <h4>Victor Santos</h4>
                            <span>Striker</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
    )
}

export default About;