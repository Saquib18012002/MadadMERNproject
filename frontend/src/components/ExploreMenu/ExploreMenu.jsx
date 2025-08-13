import React, { useContext } from 'react'
import './ExploreMenu.css'
import { StoreContext } from '../../Context/StoreContext'

const ExploreMenu = ({category,setCategory}) => {

  const {menu_list} = useContext(StoreContext);
  
  return (
    // <div className='explore-menu' id='explore-menu'>
    <div className='explore-service' id='explore-service'>
      <hr></hr>
      <h1>Explore our services</h1>
      {/* <p className='explore-menu-text'>"Explore our range of services designed to make your life easier—your one-stop solution for every need."</p> */}
      <p className='explore-service-text'>"Explore our range of services designed to make your life easier—your one-stop solution for every need."</p>
      {/* <div className="explore-menu-list"> */}
      <div className="explore-service-list">
        {menu_list.map((item,index)=>{
            return (
                // <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='explore-menu-list-item'>
                <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='explore-service-list-item'>
                    <img src={item.menu_image} className={category===item.menu_name?"active":""} alt="" />
                    <p >{item.menu_name}</p>
                </div>
            )
        })}
      </div>
      <hr />
    </div>
  )
}

export default ExploreMenu
