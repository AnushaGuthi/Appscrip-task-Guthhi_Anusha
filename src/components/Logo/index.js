import {Component} from 'react';

import TabList from '../TabList';
import AppItem from '../AppItem';


import { CgEditMask } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoBagHandleOutline } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

import'./index.css';

const tabsList = [
  {tabId: 'SHOP', displayText: 'Shop'},
  {tabId: 'SKILL', displayText: 'Skill'},
  {tabId: 'STORES', displayText: 'Stores'},
  {tabId: 'ABOUT', displayText: 'About'},
  {tabId: 'CONTACT US', displayText: 'Contact us'},
]

const appsList = [
  {
    productId: 0,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762019446/Derstuewe-Lightweight-School-Bag-College-Laptop-Backpack-for-Boy-and-Girls-Black-Color_6ad971cd-d3f9-4fd0-994b-a98376714bf5.4145abfbc721ce402ca347126e404868_wwkmas.jpg',
    category: 'SHOP',
  },
  {
    productId: 1, 
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762019474/Warm-Brown_Creamy-Beige-Teddy-Bears_1_ukwdxs.jpg',
    category: 'SKILL',
  },
  {
   productId: 2,
     productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020135/Brooke-Womens-Brown-Leather-Belt-Antique-Brass-Buckle-Front_938x_rs3ynw.jpg',
    category: 'SHOP',
  },
  {
    productId: 3,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020160/CS6010_Male_OrganicCottonCap-DeepBlack_2_19ff1aee-3baa-4093-ab92-dcb114b0fbfa_nfl1un.jpg',
    category: 'SKILL',
  },
  {
    productId: 4,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020188/Aursear-School-Bag-Backpacks-for-Girls-Shoulder-Children-School-Bookbags-for-Kids-Primary-School-Season-Gift-Pink_387bc0d6-cbed-4b4b-b10c-fc53cc5f9c57.6f4f04e9adb4b2d18ed46d4dd445e94d_ux2aj1.jpg',
    category: 'SHOP',
  },
  {
    productId: 5,
     productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020204/G_Site_YC_ContentCenter_Handbag_10986_01_eadoxd.png',
    category: 'SHOP',
  },
  {
   productId: 6,
 productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020221/red-iconic-large-shopping-bag_ih6mmx.jpg',
    category: 'SKILL',
  },
  {
    productId: 7,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020238/-9566461657118_cqiaxk.jpg',
    category: 'STORES',
  },
  {
    productId: 8,
     productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020297/819BU8F4ZIL_w2qncd.jpg',
    category: 'ABOUT',
  },
  {
    productId: 9,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762019474/Warm-Brown_Creamy-Beige-Teddy-Bears_1_ukwdxs.jpg',
    category: 'SOCIAL',
  },
  {
   productId: 10,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762043855/y09ydoqdjmgjx8meu9b9_fz0vol.jpg',
    category: 'STORES',
  },
  {
   productId: 11,
     productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762019474/Warm-Brown_Creamy-Beige-Teddy-Bears_1_ukwdxs.jpg',
    category: 'SOCIAL',
  },
  {
    productId: 12,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020297/819BU8F4ZIL_w2qncd.jpg',
    category: 'ABOUT',
  },
  {
   productId: 13,
     productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020221/red-iconic-large-shopping-bag_ih6mmx.jpg',
    category: 'SOCIAL',
  },
  {
    productId: 14,
     productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020297/819BU8F4ZIL_w2qncd.jpg',
    category: 'STORES',
  },
  {
    productId: 15,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1758760434/cld-sample-5.jpg',
    category: 'CONTACT US',
  },
  {
    productId: 16,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762020297/819BU8F4ZIL_w2qncd.jpg',
    category: 'STORES',
  },
  {
   productId: 17,
    productName: 'Product Name',
    productDiscription:'Sign  or create an account to see pricing',
    imageUrl:
      'https://res.cloudinary.com/did4thngq/image/upload/v1762019446/Derstuewe-Lightweight-School-Bag-College-Laptop-Backpack-for-Boy-and-Girls-Black-Color_6ad971cd-d3f9-4fd0-994b-a98376714bf5.4145abfbc721ce402ca347126e404868_wwkmas.jpg',
    category: 'CONTACT US',
  },
  
 
]


class Logo extends Component{

    state={activeTabId:tabsList[0].tabId}

    setActiveTabId = tabId => {
    this.setState({activeTabId: tabId})
  }

    render(){
        const {activeTabId}=this.state
        return(
            <div className="appscrip-container">
             
                <div className="logo-container">
                    <div className="heading-container">
                        <CgEditMask/>
                        <h1>Logo</h1>
                    <div className="icons-row">
                        <CiSearch />
                        <CiHeart />
                        <IoBagHandleOutline />
                        <IoPersonOutline />
                        <select>
                             <option>End</option>
                        </select>
                    </div>
                    
                   
                    </div>
                    <div classNme="discription-container">
                      <h1 className="discription-header">DISCOVER OUR PRODUCTS</h1>
                     <p classname="discription-products">We’re building Discover products by listening to consumers and developing products and programs that help them get the most for their money.</p>

                    </div>
                    <ul className="tabs-list">
                   {tabsList.map(eachTab => (
                       <TabList
                key={eachTab.tabId}
                tabDetails={eachTab}
                setActiveTabId={this.setActiveTabId}
                isActive={activeTabId === eachTab.tabId}
                         />
                    ))}
                    </ul>
                    <div className="product-and-fiter-container">
                    <div className="filters-container">
                      <div>
                        <input type="checkbox" className="checkbox" id="checkboxInput"/>
                      <label htmlFor="checkboxInput" className="label">CUSTAMIZABLE</label>
                      </div>
                     
                      
                      <h1 className="customise-head">IDEAL FOR <MdOutlineKeyboardArrowUp /></h1>
                      <p className="all">All</p>
                      <div>
                         <input type="checkbox" className='filter-checkbox' id='menId'/>
                      <label htmlFor="menId" className='fiter-products' >Men</label>
                      </div>
                      <div>
                         <input type="checkbox" className='filter-checkbox' id='womenId'/>
                      <label htmlFor="womenId" className='fiter-products' >Women</label>
                      </div>
                      <div>
                        <input type="checkbox" className='filter-checkbox' id='babyId'/>
                      <label htmlFor='babyId' className='fiter-products' >Baby & Kids</label>
                      </div>

                      <h1 className="customise-head">OCCASION <MdOutlineKeyboardArrowUp /></h1>
                      <p className="all">All</p>

                      <h1 className="customise-head">WORK <MdOutlineKeyboardArrowUp /></h1>
                      <p className="all">All</p>

                      <h1 className="customise-head">FABRICK <MdOutlineKeyboardArrowUp /></h1>
                      <p className="all">All</p>

                      <h1 className="customise-head">SEGMENT <MdOutlineKeyboardArrowUp /></h1>
                      <p className="all">All</p> 
                      
                      <h1 className="customise-head">SUITABLE FOR<MdOutlineKeyboardArrowUp /></h1>
                      <p className="all">All</p>

                      <h1 className="customise-head">RAWMATERIAL <MdOutlineKeyboardArrowUp /></h1>
                      <p className="all">All</p>

                      <h1 className="customise-head">PATTERN <MdOutlineKeyboardArrowUp/></h1>
                      <p className="all">All</p>
                     
        

                    </div>
                    <div clssName="app-container">
                       <ul className="apps-list">
                         {appsList.map(eachApp => (
                            <AppItem key={eachApp.productId} appDetails={eachApp} />
                          ))}
                      </ul>
                    </div>
                   
                    </div>  

                    <div className="contact-detatails-container">
                        <div className="sign-and-contact-container">
                          <div className="sign-container">
                            <h1 className="heading">BE THE FIRST YOU KNOW</h1>
                            <p className="sign-paragraph">Sign up for update from meta house</p>
                            <div className="input-container">
                              <input type="text" placeholder="Enter your e-mail...." className="input-name"/>
                              <button type="button" className='subscribe-btn'>SUBSCRIBE</button>
                            </div>


                          </div>
                          <div className="contact-container">
                            <h1 className="heading">CONTACT US</h1>
                            <p className="sign-paragraph">+44 789048362662</p>
                            <p className="sign-paragraph">customesize24@gmail.com</p>
                            <h1 className="heading">CURRENCY</h1>
                            <div className="image-container"> 
                                <img src="https://res.cloudinary.com/did4thngq/image/upload/v1762054010/Flag-United-States-of-America_ypnbc5.jpg" alt="USA" className="country-imge"  />
                                <p>USA</p>

                            </div>
                            <p className="sign-paragraph">Trasctions will be Complited in Euros</p>
                        
                          </div>

                          </div>
                          <hr className="harizontal-line"/>
                          <div className="about-container">
                            <div className="meta-muse-container">
                              <h1 className="heading">Metta muse</h1>
                              <p>About us</p>
                              <p>Stories</p>
                              <p>Artisans</p>
                              <p>Boutiques</p>
                              <p>Contact us</p>

                            </div>
                            <div className="quick-links-container">
                              <h1 className="heading">Quick Links</h1>
                              <p>Join/Login </p>
                              <p>Payment </p>
                              <p>Refunds</p>
                              <p>FAQ's</p>
                              <p>Terms and Conditions </p>
                            </div>
                            <div className="follow-container">
                              <h1 className="heading">FOLLOW US</h1>
                              <div className="social-media">
                                <FaInstagram className="social-media-icon"/>
                                <FaLinkedin className="social-media-icon"/>

                              </div>
                              <h1 className="heading metta-acepts">metta muse ACCEPTS</h1>
                              <div className="payment-container">
                                <img src="https://res.cloudinary.com/did4thngq/image/upload/v1762055266/dabTMaNiM5qOR2HSKWEcV55XP1TkIjD3300ApfWf0_-uJH5ylc0p2wgElwBilOYbCWw736EFAWzfuJAqOnB_Rq6PhvknFbGm68ZQ4A_j6pmlm.jpg" alt="paments" className="payment-image"/>
                                <img src="https://res.cloudinary.com/did4thngq/image/upload/v1762055309/PhonePe_vertical-16158be8710408f3561e1d07d01d5d89_ivohvp.png" alt="paments" className="payment-image"/>
                                <img src="https://res.cloudinary.com/did4thngq/image/upload/v1762055342/mini-hero-applepay_xxo9ri.png" alt="paments" className="payment-image"/>
                                <img src="https://res.cloudinary.com/did4thngq/image/upload/v1762055448/payment-wallet-logo-design-with-gradient-colorful-style_587843-246_bodtnh.jpg" alt="paments" className="payment-image"/>
                              </div>

    
                            </div>
                          </div>
                          <p className='copy-right'>Copy right @2023</p>
                    </div>

                   
                
                </div>
                

            </div>
           
           

        )
    }
}

export default Logo