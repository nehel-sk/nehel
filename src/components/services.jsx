import './services.css'

const Services = ()=>{

    const serviceList = [
        {
            serviceName: "Fontend Development",
            serviceDesc:"I bulid morder, responsive and user-friendly web experiences using the latest technologies. "
        },
        {
            serviceName: "UI/UX Design",
            serviceDesc:"I bulid morder, responsive and user-friendly web experiences using the latest technologies. "
        },
        {
            serviceName: "Bug Fix",
            serviceDesc:"I bulid morder, responsive and user-friendly web experiences using the latest technologies. "
        }
    ]

    return(
        <>
            <section className="services">
                <div className="services-content">
                    <p className='services-title'><span></span>SERVICES</p>
                    <p className='services-header'>What I <span>Do.</span></p>
                    <div className="services-description">
                        <p>
                            I bulid morder, responsive and user-friendly
                             web experiences using the latest technologies. 
                        </p>
                    </div>
                </div>

                <div className="service-cards">
                    {serviceList.map((card, index)=>{
                        return(
                            <div className="service-card">
                                <h3>{card.serviceName}</h3>
                                <p>{card.serviceDesc}</p>
                            </div>
                        )
                    })}
                </div>
            </section>
        </>
    )
}

export default Services