function Home() {
    return(
        <>
         <div className="container-fluid p-0 mb-5 wow fadeIn" data-wow-delay="0.1s">
           <div id="header-carousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner rounded">
                <div className="carousel-item active">
                    <img className="w-100" src="img/carousel-1.jpg" alt="Image"/>
                    <div className="carousel-caption d-flex align-items-center justify-content-center">
                        <div className="caption-text d-inline rounded m-4 p-4 m-lg-5 p-lg-5">
                            <h2 className="text-primary animated slideInDown mb-4">A New Era of Football</h2>
                            <h1 className="display-1 mb-4 text-white animated slideInDown">Play With Pride.<br/>Fight With Passion.</h1>
                            <p className="fs-4 text-light mb-5 animated slideInDown">Aurelia FC — Together We Rise</p>
                            <a href="" className="btn btn-primary py-3 px-5 animated slideInDown">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="carousel-item">
                    <img className="w-100" src="img/carousel-2.jpg" alt="Image"/>
                    <div className="carousel-caption d-flex align-items-center justify-content-center">
                        <div className="caption-text d-inline rounded m-4 p-4 m-lg-5 p-lg-5">
                            <h2 className="text-primary animated slideInDown">The Lions Are Ready</h2>
                            <h1 className="display-1 mb-4 text-white animated slideInDown">Built on History.<br/>Driven by Ambition</h1>
                            <p className="fs-4 text-light mb-5 animated slideInDown">Chasing Glory Across Europe</p>
                            <a href="" className="btn btn-primary py-3 px-5 animated slideInDown">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#header-carousel"
                data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#header-carousel"
                data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    </div>






    <div className="container-fluid py-5">
        <div className="container">
            <div className="bg-secondary rounded p-5">
                <h1 className="display-5 text-center">UEFA Champions League</h1>
                <p className="text-center fs-3 mb-4">(Group Stage)</p>
                <div id="match-countdown" className="d-flex justify-content-center mb-4"></div>
                <div className="text-center w-100 ps-4">
                    <div className="d-flex align-items-center justify-content-around mb-4">
                        <div className="text-center">
                            <img className="img-fluid rounded mb-3" height="100" src="img/logo-1.png" alt=""/>
                            <h5>Aurelia FC</h5>
                        </div>
                        <div className="bg-primary text-white rounded py-2 py-md-3 px-3 px-md-4">VS</div>
                        <div className="text-center">
                            <img className="img-fluid rounded mb-3" height="100" src="img/logo-2.png" alt=""/>
                            <h5>Valencia CF</h5>
                        </div>
                    </div>
                    <p className="mb-0">January 01, 2045 - 3:30 AM GMT+0</p>
                    <p>Aurelia Grand Stadium</p>
                    <a className="btn btn-primary py-2 px-4" href="">Get Match Tickets</a>
                </div>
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
                        <img className="img-fluid w-100" src="img/highlight-1.jpg" alt=""/>
                        <a className="highlight-overlay text-decoration-none" href="">
                            <small>January 01, 2045</small>
                            <h4 className="lh-base text-white mb-3">A Dramatic Night in Madrid</h4>
                            <span className="btn btn-square btn-primary"><i className="fa fa-arrow-right"></i></span>
                        </a>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeIn" data-wow-delay="0.3s">
                    <div className="highlight-item position-relative overflow-hidden rounded mb-2">
                        <img className="img-fluid w-100" src="img/highlight-2.jpg" alt=""/>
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
                        <img className="img-fluid w-100" src="img/highlight-4.jpg" alt=""/>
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
    








    <div className="container-fluid py-5">
        <div className="container">
            <div className="row g-5">
                <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
                    <img className="img-fluid w-100 h-100 rounded" src="img/about.jpg" alt=""/>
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
                <p className="d-inline-block bg-secondary rounded text-primary py-2 px-3 mb-3">Upcoming Matches</p>
                <h1 className="display-5">The Road to Glory Continues</h1>
            </div>
            <div className="row g-4">
                <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="match-item position-relative overflow-hidden bg-secondary rounded d-flex h-100 p-5 ps-0">
                        <div className="bg-dark rounded-end d-none d-sm-flex flex-column flex-shrink-0 align-items-center justify-content-center" style={{width: "75px", height: "75px"}}>
                            <h3 className="text-primary mb-0">01</h3>
                            <span>JAN</span>
                        </div>
                        <div className="text-center w-100 ps-4">
                            <div className="d-flex align-items-center justify-content-around mb-4">
                                <div className="text-center">
                                    <img className="img-fluid rounded mb-3" src="img/logo-1.png" alt=""/>
                                    <h6>Aurelia FC</h6>
                                </div>
                                <div className="bg-primary text-white rounded py-2 px-3">VS</div>
                                <div className="text-center">
                                    <img className="img-fluid rounded mb-3" src="img/logo-2.png" alt=""/>
                                    <h6>Valencia CF</h6>
                                </div>
                            </div>
                            <h4>UEFA Champions League</h4>
                            <p>Aurelia Grand Stadium</p>
                        </div>
                        <a className="btn btn-primary py-2 px-3" href="">Buy Ticket</a>
                    </div>
                </div>
                <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="match-item position-relative overflow-hidden bg-secondary rounded d-flex h-100 p-5 ps-0">
                        <div className="bg-dark rounded-end d-none d-sm-flex flex-column flex-shrink-0 align-items-center justify-content-center" style={{width: "75px", height: "75px"}}>
                            <h3 className="text-primary mb-0">01</h3>
                            <span>JAN</span>
                        </div>
                        <div className="text-center w-100 ps-4">
                            <div className="d-flex align-items-center justify-content-around mb-4">
                                <div className="text-center">
                                    <img className="img-fluid rounded mb-3" src="img/logo-4.png" alt=""/>
                                    <h6>AS Roma</h6>
                                </div>
                                <div className="bg-primary text-white rounded py-2 px-3">VS</div>
                                <div className="text-center">
                                    <img className="img-fluid rounded mb-3" src="img/logo-1.png" alt=""/>
                                    <h6>Aurelia FC</h6>
                                </div>
                            </div>
                            <h4>Serie A</h4>
                            <p>Aurelia Grand Stadium</p>
                        </div>
                        <a className="btn btn-primary py-2 px-3" href="">Buy Ticket</a>
                    </div>
                </div>
                <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="match-item position-relative overflow-hidden bg-secondary rounded d-flex h-100 p-5 ps-0">
                        <div className="bg-dark rounded-end d-none d-sm-flex flex-column flex-shrink-0 align-items-center justify-content-center" style={{width: "75px", height: "75px"}}>
                            <h3 className="text-primary mb-0">01</h3>
                            <span>JAN</span>
                        </div>
                        <div className="text-center w-100 ps-4">
                            <div className="d-flex align-items-center justify-content-around mb-4">
                                <div className="text-center">
                                    <img className="img-fluid rounded mb-3" src="img/logo-4.png" alt=""/>
                                    <h6>Inter Milan</h6>
                                </div>
                                <div className="bg-primary text-white rounded py-2 px-3">VS</div>
                                <div className="text-center">
                                    <img className="img-fluid rounded mb-3" src="img/logo-1.png" alt="" />
                                    <h6>Aurelia FC</h6>
                                </div>
                            </div>
                            <h4>Serie A</h4>
                            <p>Aurelia Grand Stadium</p>
                        </div>
                        <a className="btn btn-primary py-2 px-3" href="">Buy Ticket</a>
                    </div>
                </div>
                <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="match-item position-relative overflow-hidden bg-secondary rounded d-flex h-100 p-5 ps-0">
                        <div className="bg-dark rounded-end d-none d-sm-flex flex-column flex-shrink-0 align-items-center justify-content-center" style={{width: "75px", height: "75px"}}>
                            <h3 className="text-primary mb-0">01</h3>
                            <span>JAN</span>
                        </div>
                        <div className="text-center w-100 ps-4">
                            <div className="d-flex align-items-center justify-content-around mb-4">
                                <div className="text-center">
                                    <img className="img-fluid rounded mb-3" src="img/logo-1.png" alt=""/>
                                    <h6>Aurelia FC</h6>
                                </div>
                                <div className="bg-primary text-white rounded py-2 px-3">VS</div>
                                <div className="text-center">
                                    <img className="img-fluid rounded mb-3" src="img/logo-3.png" alt="" />
                                    <h6>Borussia Dortmund</h6>
                                </div>
                            </div>
                            <h4>UEFA Champions League</h4>
                            <p>Aurelia Grand Stadium</p>
                        </div>
                        <a className="btn btn-primary py-2 px-3" href="">Buy Ticket</a>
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
    




    <div className="container-fluid py-5">
        <div className="container">
            <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: "500px"}}>
                <p className="d-inline-block bg-secondary rounded text-primary py-2 px-3 mb-3">Club Events</p>
                <h1 className="display-5">Football Beyond the Pitch</h1>
            </div>
            <div className="row g-4">
                <div className="col-md-6 col-lg-4 wow fadeIn" data-wow-delay="0.1s">
                    <div className="bg-secondary rounded h-100 p-4">
                        <img className="img-fluid rounded w-100 mb-4" src="img/event-1.jpg" alt=""/>
                        <a href="#" className="h4 d-inline-block">Aurelia FC Fan Festival</a>
                        <p className="text-white">Meet the Players | Live Music | Family Fun</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis</p>
                        <hr className="w-25"/>
                        <p className="mb-1"><i className="fa fa-clock text-primary me-2"></i>10:00 AM - 18:00 PM</p>
                        <p className="mb-1"><i className="fa fa-calendar-alt text-primary me-2"></i>Jan 01 - Jan 10, 2045</p>
                        <p className="mb-0"><i className="fa fa-map-marker-alt text-primary me-2"></i>123 Street, New York, USA</p>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4 wow fadeIn" data-wow-delay="0.3s">
                    <div className="bg-secondary rounded h-100 p-4">
                        <img className="img-fluid rounded w-100 mb-4" src="img/event-2.jpg" alt=""/>
                        <a href="#" className="h4 d-inline-block">Legends of Aurelia Night</a>
                        <p className="text-white">Celebrating the Heroes of Our History</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis</p>
                        <hr className="w-25"/>
                        <p className="mb-1"><i className="fa fa-clock text-primary me-2"></i>10:00 AM - 18:00 PM</p>
                        <p className="mb-1"><i className="fa fa-calendar-alt text-primary me-2"></i>Jan 01 - Jan 10, 2045</p>
                        <p className="mb-0"><i className="fa fa-map-marker-alt text-primary me-2"></i>123 Street, New York, USA</p>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4 wow fadeIn" data-wow-delay="0.5s">
                    <div className="bg-secondary rounded h-100 p-4">
                        <img className="img-fluid rounded w-100 mb-4" src="img/event-3.jpg" alt=""/>
                        <a href="#" className="h4 d-inline-block">Junior Lions Football Camp</a>
                        <p className="text-white">Train | Learn | Believe</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis</p>
                        <hr className="w-25"/>
                        <p className="mb-1"><i className="fa fa-clock text-primary me-2"></i>10:00 AM - 18:00 PM</p>
                        <p className="mb-1"><i className="fa fa-calendar-alt text-primary me-2"></i>Jan 01 - Jan 10, 2045</p>
                        <p className="mb-0"><i className="fa fa-map-marker-alt text-primary me-2"></i>123 Street, New York, USA</p>
                    </div>
                </div>
            </div>
        </div>
       </div>
        </>
    )
}


export default Home;