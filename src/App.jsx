import React, { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, isopen] = useState(false);
  function Openmenu() {
    isopen(true);
  }
  function Closemenu() {
    isopen(false);
  }
  return (
    <div className="whole">
      <div className="container light-brown">
        {/*whole-container-contain-contain1-contain2-*/}
        <nav className="contain ">
          <div className="contain1">
            <div className="txt">
              <h1>Masala Yard</h1>
            </div>
            <div className="list">
              {!menuOpen ? (
                <span id="show" onClick={Openmenu}>
                  ☰
                </span>
              ) : (
                <span id="hide" onClick={Closemenu}>
                  ☒
                </span>
              )}
              <ul id="menu" className={menuOpen ? "isopen" : ""}>
                <li>
                  <a href="#menu">Menu</a>
                </li>
                <li>
                  <a href="#gallery">Gallery</a>
                </li>
                <li>
                  <a href="#location">Location</a>
                </li>
                <li>
                  <a href="#reserve">Reserve</a>
                </li>
              </ul>
            </div>
            {/*list-close */}
          </div>
          {/*contain1-close */}

          <div className="contain2">
            <div className="btn">
              <button>
                <h3>Reserve a table</h3>
              </button>
            </div>
            {/*btn-close */}
          </div>
          {/*contain2-cose */}
        </nav>

        <main>
          {" "}
          {/* main1 -left box ,right box*/}
          <div className="left-box">
            <section className="sec1 b1-sec1">
              <div className="head">
                <h5>GRAND TRUNK ROAD KITCHEN · EST. 2024</h5>
              </div>
              <div className="content">
                <h2>
                  FIRE. <br />
                  SPICE. <br />
                  FAMILY <br />
                  TABLE.
                </h2>
                <p>
                  Regional Indian cooking built around a wood-fired tandoor —
                  bold,
                  <br /> unapologetic flavors served family-style for everyone
                  who walks through the <br /> door.
                </p>
              </div>
              <div className="btn btns">
                <button>
                  <h3>Reserve a table</h3>
                </button>

                <button>
                  <h3>View Menu</h3>
                </button>
              </div>
              {/*btn-close */}

              <div className="bottom">
                <button>
                  <i className="fa-solid fa-circle"></i>Open now · Kitchen
                  closes 11:00 PM
                </button>
              </div>
            </section>
          </div>
          <div className="right-box">
            <section className="sec2">
              <img src="/imgs/img1.jpg" alt="" />
            </section>
          </div>
        </main>
      </div>
      {/* main2 -leftbox -right-box */}

      <main className="light-brown">
        <div className="left-box">
          <section className="sec1 ">
            <div className="content">
              <h2>
                {" "}
                A KITCHEN <br />
                BUILT ON FIRE
              </h2>
              <div className="circles">
                <i className="fa-solid fa-circle"></i>
                <i className="fa-solid fa-circle"></i>
                <i className="fa-solid fa-circle"></i>
                <i className="fa-solid fa-circle"></i>
                <i className="fa-solid fa-circle"></i>
                <i className="fa-solid fa-circle"></i>
                <i className="fa-solid fa-circle"></i>
              </div>
              <p className="p">
                Masala Yard draws recipes from the Grand Trunk Road corridor —
                Punjab, Delhi, Bengal, Kerala — reworked for a modern Portland
                table. Every curry starts in the tandoor; every spice blend is
                ground in-house daily. We keep it simple: seasonal produce,
                slow-cooked proteins, and a family-style format that turns
                strangers into a shared table.
              </p>
            </div>
          </section>
        </div>
        <div className="right-box">
          <section className="sec2">
            <img src="/imgs/img2.jpg" alt="" />
          </section>
        </div>
      </main>

      <div className=" dark-brown" id="dark-txt">
        <div className="left-box">
          <section className="sec1 ">
            <div className="content">
              <h2>FROM THE TANDOOR</h2>
            </div>
            <div className="circles">
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
            </div>
          </section>
        </div>

        <div className="contain2">
          <div className="btn view">
            <button>
              <h3>View Full Menu →</h3>
            </button>
          </div>
        </div>
      </div>

      <div className="below-txt dark-brown" id="imgs-box">
        <div className="img-box">
          <img src="/imgs/img3.jpg" alt="" />

          <div className="box">
            <h2>Tandoori Salmon Tikka</h2>
            <p>$24</p>
          </div>
          <div className="para">
            <p>
              Marinated in yogurt and smoked paprika, roasted in the tandoor
              until <br /> charred and flaky.
            </p>
          </div>
          <div className="dark-btn">
            <button>GLUTEN-FREE</button>
            <button>🌶 MEDIUM HEAT</button>
          </div>
        </div>

        <div className="img-box">
          <img src="/imgs/img4.jpg" alt="" />

          <div className="box">
            <h2>Kerala Coconut Fish Curry</h2>
            <p>$22</p>
          </div>
          <div className="para">
            <p>
              Slow-simmered in toasted coconut milk with mustard seeds, curry
              leaves,
              <br /> and tamarind..
            </p>
          </div>
          <div className="dark-btn">
            <button>GLUTEN-FREE</button>
            <button>🌶 MEDIUM HEAT</button>
          </div>
        </div>
        <div className="img-box ">
          <img src="/imgs/img5.jpg" alt="" />

          <div className="box">
            <h2>Truffle Butter Chicken</h2>
            <p>$21</p>
          </div>
          <div className="para">
            <p>
              Tandoori chicken finished in a spiced tomato cream reduction with
              a <br /> whisper of truffle oil.
            </p>
          </div>
          <div className="dark-btn">
            <button>VEGETARIAN OPTION</button>
            <button>🌶 MEDIUM HEAT</button>
          </div>
        </div>
      </div>

      <div className="light-box light-brown">
        <div className="head4">
          <h1>DIETARY & ALLERGEN TRANSPARENCY</h1>
        </div>
        <div className="cards-box">
          <div className="card">
            <div className="icon">
              <i className="fas fa-leaf text-3xl text-tiger-gold"></i>
            </div>
            <div className="heading">
              <h2>Vegetarian</h2>
            </div>
            <div className="txt-box">
              <p>
                Full vegetarian menu with clearly marked plant-forward dishes.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="icon">
              <i className="fas fa-seedling text-3xl text-tiger-gold"></i>
            </div>
            <div className="heading">
              <h2>Vegan Options</h2>
            </div>
            <div className="txt-box">
              <p>Multiple vegan curries and sides, never an afterthought.</p>
            </div>
          </div>
          <div className="card">
            <div className="icon">
              <i className="fas fa-wheat-awn-circle-exclamation text-3xl text-tiger-gold"></i>
            </div>
            <div className="heading">
              <h2>Gluten-Free</h2>
            </div>
            <div className="txt-box">
              <p>
                Clearly labeled GF dishes; rice and millet alternatives
                available.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="icon">
              <i className="fas fa-shield-heart text-3xl text-tiger-gold"></i>
            </div>
            <div className="heading">
              <h2>Allergen Info</h2>
            </div>
            <div className="txt-box">
              <p>Full allergen guide on request; ask your server any time.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="location-section  dark-brown">
        <div className="left-box">
          <section className="sec1 ">
            <div className="content">
              <h2>FIND THE YARD</h2>
            </div>
            <div className="circles">
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
            </div>

            <div className="info">
              <div className="addr">
                <span>
                  <strong>Address</strong>: 214 Trestle Row, Portland, OR 97209
                </span>
              </div>
              <div className="addr">
                <span>
                  <strong>Neighborhood</strong>: Pearl District
                </span>
              </div>
              <div className="addr">
                <span>
                  <strong>Hours</strong>: Mon - Thu 5 - 10 PM · Fri - Sat 5 - 11
                  PM · Sun 4 - 9 PM
                </span>
              </div>

              <div className="dark-btn">
                <button>GET DIRECTIONS</button>
                <button>CALL RESTAURANT</button>
              </div>
            </div>
          </section>
        </div>

        <div className="map-card">
          <span className="map-label">MAP VIEW</span>

          <div className="map-placeholder">
            <p>Interactive map — 214 Trestle Row, Portland, OR 97209</p>
          </div>
          <hr />
          <div className="map-details">
            <div className="detail-row">
              <span className="detail-label">Parking</span>
              <span className="detail-value">Street + Trestle Row garage</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Transit</span>
              <span className="detail-value">
                NW 10th &amp; Everett stop, 2 min walk
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Accessibility</span>
              <span className="detail-value">
                Step-free entrance, accessible restroom
              </span>
            </div>
          </div>
        </div>
        {/* <div className="front"></div> */}
      </div>

      <div className="light-brown" id="dark-txt">
        <div className="left-box">
          <section className="sec1 ">
            <div className="content">
              <h2>THE TABLE</h2>
            </div>
            <div className="circles">
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
              <i className="fa-solid fa-circle"></i>
            </div>
          </section>
        </div>

        <div className="contain2">
          <div className="btn view">
            <button>
              <h3>View Full Gallery</h3>
            </button>
          </div>
        </div>
      </div>
      <div className="gallery-box light-brown">
        <div className="pic img1">
          <img src="/imgs/img6.jpg" alt="" />
        </div>
        <div className="pic img2">
          <img src="/imgs/img7.jpg" alt="" />
        </div>
        <div className="pic">
          <img src="/imgs/img8.jpg" alt="" />
        </div>
        <div className="pic">
          <img src="/imgs/img9.jpg" alt="" />
        </div>
        <div className="pic">
          <img src="/imgs/img10.jpg" alt="" />
        </div>
      </div>

      <div className="feedback dark-brown">
        <div className="feedbk-head">
          <h1>WHAT PEOPLE ARE SAYING</h1>
        </div>

        <div className="feedbk-cards">
          <div className="feedbk-card">
            <p>
              "The tandoori salmon is the best thing I've had in the Pearl
              District. Family-style service makes you actually want to linger."
            </p>
            <span>— Priya M. · Pearl District regular</span>
          </div>

          <div className="feedbk-card">
            <p>
              "Finally an Indian spot that takes its gluten-free game seriously.
              The coconut fish curry is unreal."
            </p>
            <span>— Marcus T. · First-time visitor</span>
          </div>

          <div className="feedbk-card">
            <p>
              "We booked for our anniversary and they made it feel like we were
              dining at someone's home. Generous, warm, unforgettable."
            </p>
            <span>— Elena & Sam · Anniversary dinner</span>
          </div>
        </div>
      </div>

      <div className="footer-page dark-brown">
        <div className="display-footer">
          <div className="footer-head ">
            <h1>RESERVE A TABLE</h1>
            <p>--------------</p>
            <p>
              Walk-ins welcome, but the tandoor books up fast on weekends.{" "}
              <br />
              Secure your corner of the family table.
            </p>
          </div>
          <div className="btn btns center">
            <button>
              <h3>Reserve Now</h3>
            </button>

            <button>
              <h3>Order for pickup</h3>
            </button>
          </div>
          {/*btn-close */}
        </div>
      </div>

      <div className="footer-sec">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div className="column">
            <h4 style={{ fontSize: "20px" }}>MASALA YARD</h4>
            <p>
              Regional Indian cuisine, family-style.
              <br />
              Portland, Oregon.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="column">
            <h4>Navigate</h4>
            <ul>
              <li>
                <a href="#menu">Menu</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#location">Location</a>
              </li>
              <li>
                <a href="#reserve">Reserve</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Address & Contact */}
          <div className="column">
            <h4>Visit</h4>
            <p>
              214 Trestle Row
              <br />
              Portland, OR 97209
            </p>
            <p>(503) 555-0142</p>
          </div>

          {/* Column 4: Operating Hours */}
          <div className="column">
            <h4>Hours</h4>
            <div className="hours-row">
              <span>Mon - Thu</span>
              <span>5 - 10 PM</span>
            </div>
            <div className="hours-row">
              <span>Fri - Sat</span>
              <span>5 - 11 PM</span>
            </div>
            <div className="hours-row">
              <span>Sunday</span>
              <span>4 - 9 PM</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <p>© 2024 MASALA YARD. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
