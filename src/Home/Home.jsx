import React from 'react'
import logo from '../assets/imges/avataaars.aa9aff02ddd0ef36a1724ecef4133df9.svg'


export default function Home() {
  return (
    <div>

      <header>
        <div className="container d-flex align-items-center flex-column">
          <div className="img">
            <img width="250 px" src={logo} alt="img" />
          </div>
          <h1 className='text-white fw-bolder'>Start React</h1>
          <div className="Home-divider mb-3 d-flex justify-content-center align-items-center">
            <div className="line me-3"></div>
            <i className='mx-auto fa-solid fa-star fa-xlg' ></i>
            <div className="line ms-3"></div>

          </div>
          <div className='text-align-center text-white' >Graphic Artist - Web Designer - Illustrator</div>
        </div>
      </header>
    </div>
  )
}
