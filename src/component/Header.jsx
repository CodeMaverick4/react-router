import { NavLink } from "react-router-dom"

const Header = ()=>{
    return(
        <div className="header">
            <NavLink to={'/'}>Home</NavLink>
            <NavLink to={'/Products'}>Product</NavLink>
            <NavLink to={'/contact-us'}>Contact Us</NavLink>
        </div>
    )
}

export default Header