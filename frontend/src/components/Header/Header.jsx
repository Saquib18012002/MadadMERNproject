import React from 'react'
import './Header.css'
import { assets } from '../../assets/assets'

const Header = () => {
    return (
        <div className='header'>
            <div className='header-contents'>
                <hr></hr>
                <h2>Book your Service Here</h2>
                <p>Bringing convenience to your doorstep—because your home deserves the best care, effortlessly.</p>
                {/* <button>View Services</button> */}
            </div>
        </div>
    )
}

export default Header
