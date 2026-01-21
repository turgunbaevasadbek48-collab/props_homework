import './Banner.css';
import get5 from '../../assets/get5.png';

const Banner = () => {
  return (
    <div className='banner'>
      <div className='ba-div'>
        <div className='div1'>
          <button>2 HOURS</button>
          <p>DO WE MATCH?</p>
          <br />
          <h3>DISCOVERY CALL</h3>
          <br />
          <p>Before we start, we determine if and how I can help you. What <br /> are your requirements 
          for your new website? Why do you need a <br /> new website? What goals do you have, and what 
          problems can <br /> we solve with a new website?</p>
          <br />
          <br />
          <ul>
            <li>
              <a>We get to know each other better</a>
            </li>
            <br />
            <li>
              <a>Determine how I can best assist you</a>
            </li>
            <br />
            <li>
              <a>Understand the goals you have for your website</a>
            </li>
          </ul>
        </div>
        <div className='div2'>
          <button>1 WEEK</button>
          <p>LOREM IPSUM</p>
          <br />
          <h3>CONCEPT & STRATEGY</h3>
          <br />
          <p>Together, we develop a strategy that successfully combines <br /> your goals with the 
          needs of your target audience. Based on <br /> this concept, I create the first wireframes 
          and an interactive <br /> prototype. This provides us with a very good impression of the 
          <br /> website and the user interface.</p>
          <br />
          <br />
          <ul>
            <li>
              <a>UX Design</a>
            </li>
            <br />
            <li>
              <a>Wireframes</a>
            </li>
            <br />
            <li>
              <a>Interactive Prototype</a>
            </li>
          </ul>
        </div>
        <div className='div3'>
          <button>1 WEEK</button>
          <p>SOME MAGIC</p>
          <br />
          <h3>WEB DSSIGN</h3>
          <br />
          <p>Now comes the magic. Based on the previously developed <br /> concept, I create a 
          high-end screen design perfectly tailored to <br /> your brand. A web design that sets 
          you apart from your <br /> competition, fits your target audience ideally, and provides 
          an <br /> excellent user experience.</p>
          <br />
          <br />
          <ul>
            <li>
              <a>High-end web design tailored to your brand</a>
            </li>
            <br />
            <li>
              <a>Interactive prototype of the design</a>
            </li>
          </ul>
        </div>
        <div className='div4'>
          <button>2 Weeks</button>
          <p>MORE MAGIC</p>
          <br />
          <h3>DEVELOPMENT</h3>
          <br />
          <p>In this step, we breathe life into your new high-end design. You <br /> will receive a 
          custom-built website using a modular web design <br /> system and CMS integration. Animations 
          will add the necessary <br /> flair to your site and set you apart from the boring competition.</p>
          <br />
          <br />
          <ul>
            <li>
              <a>Custom framer website</a>
            </li>
            <br />
            <li>
              <a>Modular web design systems</a>
            </li>
            <br />
            <li>
              <a>CMS integration</a>
            </li>
          </ul>
        </div>
        <div className='div5'>
          <button>2 hours</button>
          <p>READY TO GO</p>
          <br />
          <h3>WEBSITE ONBOARDING</h3>
          <br />
          <p>In a personal Framer workshop, I will show you how to make <br /> changes to your new 
          website quickly and easily. Additionally, <br /> you will receive personalized Framer video 
          tutorials that you can <br /> access at any time. Edit your Framer website without a 
          <br /> complicated backend or the need for an additional programmer. <br /> It's as simple as that.</p>
          <br />
          <br />
          <ul>
            <li>
              <a>Personal workshop</a>
            </li>
            <br />
            <li>
              <a>Personalized video tutorials</a>
            </li>
            <br />
            <li>
              <a>Edit text and images directly on your website</a>
            </li>
          </ul>
        </div>
      </div>
      <div className='ba-div2'>
        <h2>What my clients say</h2>
        <br />
        <p>See what my clients have to say about working with me and the <br />
        <span className='span'>_____________</span> results I helped them achieve.</p>
        <br />
        <br />
        <img className='ba-div2-1' src={get5} alt='' />
      </div>
    </div>
  );
};

export default Banner;