import React from 'react'

export default function Contact() {
    return (
        <div>
            <section className='Contact'>
                <div className="container">
                    <h2>CONTACT SECTION</h2>
                    <div className="Contact-divider mb-3 d-flex justify-content-center align-items-center">
                        <div className="lines me-3"></div>
                        <i className='fa-solid fa-star' ></i>
                        <div className="lines ms-3"></div>
                    </div>
                    <div className="row">
                        <div className="col-lg-8 mx-auto mt-5">
                            <div className="form-group">
                                <input className='p-3 mb-3 border-none width-100 form-control' placeholder='Name' type="text" />
                            </div>
                            <div className="form-group">
                                <input className='p-3 mb-3 border-none width-100 form-control' placeholder='Email Adress' type="email" />
                            </div>
                            <div className="form-group">
                                <input className='p-3 mb-3 border-none width-100 form-control' placeholder='Phone Number' type="number" />
                            </div>
                            <div className="form-groub">
                                <textarea className='form-control' placeholder='Message'></textarea>
                            </div>
                            <div className="form-groub">
                                <input className='btn mt-4' type="submit" value="Send" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
