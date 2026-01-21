import './Header.css';
import get1 from '../../assets/get1.png';
import get2 from '../../assets/get2.png';
import get3 from '../../assets/get3.png';
import get4 from '../../assets/get4.png';

const Header = () => {
  return (
    <div className="header">
      <header className='header1'>
        <ul className='header1-list'>
          <li>
            <a href="">SERVICES</a>
          </li>
          <li>
            <a href="">WORK</a>
          </li>
          <li>
            <a href="">ABOUT</a>
          </li>
          <li>
            <a href="">BLOG</a>
          </li>
          <li>
            <a href="">PAGES ^</a>
          </li>
          <button>LET'S TALK</button>
        </ul>
      </header>
      <h2 className='header-h2'>Web Designer & Developer</h2>
      <p className='header-p'>Premium web design, development, and SEO 
      <br /> <span className='span'>_</span> services to help your business stand out.</p>
      <br />
      <br />
      <img className='he-img1' src={get1} alt="" />
      <button className='btn'>MY SERVICES</button>
      <br />
      <img className='he-img2' src={get2} alt="" />
      <div className='he-div'>
        <div>
          <p>01</p>
          <br />
          <h3>WEB DESIGN</h3>
          <br />
          <p>Visually stunning web designs that captivate your audience 
          by blending your brand voice and customer needs.</p>
          <br />
          <p><img src={get3} alt="" />ABOUT WEBDESIGN</p>
        </div>
        <div>
          <p>02</p>
          <br />
          <h3>DEVELOPMENT</h3>
          <br />
          <p>Get custom web development solutions that are tailored to your 
          specifications, designed to deliver a flawless user experience.</p>
          <br />
          <p><img src={get3} alt="" />ABOUT WEBFLOW</p>
        </div>
        <div>
          <p>03</p>
          <br />
          <h3>CONTENT & SEO</h3>
          <br />
          <p>Proven SEO strategies that enhance your online performance, 
          bringing you to the forefront of organic search results.</p>
          <br />
          <p><img src={get3} alt="" />ABOUT SEO</p>
        </div>
      </div>
      <img className='he-img3' src={get4} alt="" />
      <p className='header-p-1'>THE PROCESS</p>
      <h2 className='header-h2-1'>Your Website <span className='span'>_</span> in 5 steps</h2>
      <br />
      <p className='header-p-2'>Our process ensures that we create a 
      website <span className='span'>_____</span> tailored to your business needs.</p>
    </div>
  );
};

export default Header;