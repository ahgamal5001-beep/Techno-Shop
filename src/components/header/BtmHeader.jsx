import React, {useEffect, useState} from 'react'
import { MdMenu } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation} from 'react-router-dom';
import { PiSignIn } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";


const Navlinks = [
    { title: 'Home', link: '/' },
    { title: 'About', link: '/about' },
    { title: 'Accessories', link: '/accessories' },
    { title: 'Blog', link: '/blog' },
    { title: 'Contact', link: '/contact' }
];

function Btmheader() {

    const location = useLocation();

        const [categories, setCategories] = useState([])
        const [iscategoryopen, setiscategoryopen] = useState(false)
    useEffect(() => {
        fetch('https://dummyjson.com/products/categories')
        .then(res => res.json())
        .then(data => setCategories(data))
    }, [])
console.log(iscategoryopen)


  return (
   <div className="btm_header">
    <div className="container">
        <nav className="nav">
            <div className="category_nav">
                <div className="category_btn" onClick={() => setiscategoryopen(!iscategoryopen)}>
                    <MdMenu />
                    <p>Browse Category</p>
                    <IoMdArrowDropdown />
                </div>
                    <div className={`category_nav_list ${iscategoryopen ? 'active' : ''}`}>
            {categories.map((category) => (
                <Link key={category.slug} to={category.slug}>{category.name}</Link>
            ))}
        </div>
            </div>
        <div className="nav_links">
            {Navlinks.map((item) => (
                <li  key={item.link} className={location.pathname === item.link ? 'active' : ''} >
                     <Link to={item.link}>{item.title} </Link>
                </li>
               
            ))}

        </div>
        </nav>

        <div className="sign_regs_icon">
            <PiSignIn />
          <FaUserPlus />

        </div>
       
    </div>
   </div>
      
  
  )
}

export default Btmheader
