function Event() {
    return (
        <>
         <div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center">
            <div className="page-header-text d-inline-block rounded m-4 p-4 m-lg-5 p-lg-5">
                <h1 className="display-1 text-white mb-3 animated slideInDown">Events</h1>
                <nav aria-label="breadcrumb animated slideInDown">
                    <ol className="breadcrumb justify-content-center mb-0">
                        <li className="breadcrumb-item"><a className="text-white" href="#">Home</a></li>
                        <li className="breadcrumb-item"><a className="text-white" href="#">Pages</a></li>
                        <li className="breadcrumb-item text-primary active" aria-current="page">Events</li>
                    </ol>
                </nav>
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
                        <img className="img-fluid rounded w-100 mb-4" src="img/event-1.jpg" alt="" />
                        <a href="#" className="h4 d-inline-block">Aurelia FC Fan Festival</a>
                        <p className="text-white">Meet the Players | Live Music | Family Fun</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis</p>
                        <hr className="w-25" />
                        <p className="mb-1"><i className="fa fa-clock text-primary me-2"></i>10:00 AM - 18:00 PM</p>
                        <p className="mb-1"><i className="fa fa-calendar-alt text-primary me-2"></i>Jan 01 - Jan 10, 2045</p>
                        <p className="mb-0"><i className="fa fa-map-marker-alt text-primary me-2"></i>123 Street, New York, USA</p>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4 wow fadeIn" data-wow-delay="0.3s">
                    <div className="bg-secondary rounded h-100 p-4">
                        <img className="img-fluid rounded w-100 mb-4" src="img/event-2.jpg" alt="" />
                        <a href="#" className="h4 d-inline-block">Legends of Aurelia Night</a>
                        <p className="text-white">Celebrating the Heroes of Our History</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis</p>
                        <hr className="w-25" />
                        <p className="mb-1"><i className="fa fa-clock text-primary me-2"></i>10:00 AM - 18:00 PM</p>
                        <p className="mb-1"><i className="fa fa-calendar-alt text-primary me-2"></i>Jan 01 - Jan 10, 2045</p>
                        <p className="mb-0"><i className="fa fa-map-marker-alt text-primary me-2"></i>123 Street, New York, USA</p>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4 wow fadeIn" data-wow-delay="0.5s">
                    <div className="bg-secondary rounded h-100 p-4">
                        <img className="img-fluid rounded w-100 mb-4" src="img/event-3.jpg" alt="" />
                        <a href="#" className="h4 d-inline-block">Junior Lions Football Camp</a>
                        <p className="text-white">Train | Learn | Believe</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in vulputate turpis</p>
                        <hr className="w-25" />
                        <p className="mb-1"><i className="fa fa-clock text-primary me-2"></i>10:00 AM - 18:00 PM</p>
                        <p className="mb-1"><i className="fa fa-calendar-alt text-primary me-2"></i>Jan 01 - Jan 10, 2045</p>
                        <p className="mb-0"><i className="fa fa-map-marker-alt text-primary me-2"></i>123 Street, New York, USA</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
        </>
    );
}

export default Event;