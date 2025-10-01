import React from 'react'

export default function About() {
  return (
    <div>
      <section className='About'>
        <div className="container">
          <h2 className='text-white'>ABOUT COPONENT</h2>
          <div className="About-divider mb-3 d-flex justify-content-center align-items-center">
            <div className="line me-3"></div>
            <i className='fa-solid fa-star' ></i>
            <div className="line ms-3"></div>
          </div>
          <div className="row justify-content-center">
            <div className="col-md-12 col-lg-4">
              <p className='px-3 text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
            <div className="col-md-12 col-lg-4">
              <p className='px-3 text-white'>You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

