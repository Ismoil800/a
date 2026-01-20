import "./App.css";

import React from "react";
function App() {
  return (
    <div className="app">

      <header className="header">
        <div className="logo">Nexcent</div>
        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Community</a>
          <a href="#">Blog</a>
          <a href="#">Pricing</a>
        </nav>
        <button className="btn">Register Now</button>
      </header>

     
      <section className="hero">
        <div className="hero-text">
          <h1>
            Lessons and insights <br />
            <span>from 8 years</span>
          </h1>
          <p>
            Where to grow your business as a photographer: site or social media?
          </p>
          <button className="btn">Register</button>
        </div>

        <div className="hero-img">
          <img
            src="https://i.imgur.com/8QfY6vK.png"
            alt="hero"
          />
        </div>
      </section>

      {/* CLIENTS */}
      <section className="clients">
        <h2>Our Clients</h2>
        <p>We have been working with some Fortune 500+ clients</p>

        <div className="client-logos">
          <div className="logo-box"></div>
          <div className="logo-box"></div>
          <div className="logo-box"></div>
          <div className="logo-box"></div>
          <div className="logo-box"></div>
        </div>
      </section>


      <section className="community">
        <h2>Manage your entire community in a single system</h2>

        <div className="cards">
          <div className="card">
            <h3>Membership Organisations</h3>
            <p>
              Our membership management software provides full automation of
              membership renewals and payments.
            </p>
          </div>

          <div className="card">
            <h3>National Associations</h3>
            <p>
              Our membership management software provides full automation of
              membership renewals and payments.
            </p>
          </div>

          <div className="card">
            <h3>Clubs And Groups</h3>
            <p>
              Our membership management software provides full automation of
              membership renewals and payments.
            </p>
          </div>
        </div>
      </section>

      <section className="pixelgrade">
        <div className="pixel-img">
          <img
            src="https://i.imgur.com/1X6RzvP.png"
            alt="pixelgrade"
          />
        </div>

        <div className="pixel-text">
          <h2>The unseen of spending three years at Pixelgrade</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
            amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
          </p>
          <button className="btn">Learn More</button>
        </div>
      </section>
    </div>
  );
}

export default App;
