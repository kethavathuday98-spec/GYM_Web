import "./App.css";

function App() {
  return (
    <div className="website">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          FIT<span>ZONE</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="join-btn">Join Now</button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-title">BUILD YOUR BODY</p>

          <h1>
            Train Hard.
            <br />
            Stay Strong.
          </h1>

          <p className="hero-text">
            Transform your body and build a stronger version of yourself with
            our professional trainers.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Get Started</button>

            <button className="secondary-btn">View Programs</button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80"
            alt="Gym"
          />
        </div>

        <div className="about-content">
          <p className="section-label">ABOUT US</p>

          <h2>
            More Than Just
            <br />A Gym
          </h2>

          <p>
            FitZone is a modern fitness center designed to help you achieve your
            fitness goals. Whether you are a beginner or an experienced athlete,
            our trainers are here to guide you.
          </p>

          <div className="about-stats">
            <div>
              <h3>10+</h3>
              <p>Expert Trainers</p>
            </div>

            <div>
              <h3>5K+</h3>
              <p>Happy Members</p>
            </div>

            <div>
              <h3>8+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="programs section" id="programs">
        <div className="section-heading">
          <p className="section-label">OUR PROGRAMS</p>

          <h2>Train Your Way</h2>
        </div>

        <div className="program-grid">
          <div className="program-card">
            <div className="program-icon">🏋️</div>

            <h3>Strength Training</h3>

            <p>
              Build strength, muscle and power with professional strength
              workouts.
            </p>

            <a href="#contact">Learn More →</a>
          </div>

          <div className="program-card">
            <div className="program-icon">🏃</div>

            <h3>Cardio Training</h3>

            <p>
              Improve your stamina and cardiovascular fitness with effective
              cardio sessions.
            </p>

            <a href="#contact">Learn More →</a>
          </div>

          <div className="program-card">
            <div className="program-icon">🧘</div>

            <h3>Yoga & Flexibility</h3>

            <p>
              Improve flexibility, balance and mental wellness with guided yoga
              sessions.
            </p>

            <a href="#contact">Learn More →</a>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing section" id="pricing">
        <div className="section-heading">
          <p className="section-label">MEMBERSHIP</p>

          <h2>Choose Your Plan</h2>
        </div>

        <div className="pricing-grid">
          <div className="price-card">
            <h3>Basic</h3>

            <div className="price">
              $19
              <span>/month</span>
            </div>

            <ul>
              <li>✓ Gym Access</li>
              <li>✓ Locker Facility</li>
              <li>✓ Basic Equipment</li>
              <li>✕ Personal Trainer</li>
            </ul>

            <button>Choose Plan</button>
          </div>

          <div className="price-card featured">
            <div className="popular">MOST POPULAR</div>

            <h3>Pro</h3>

            <div className="price">
              $39
              <span>/month</span>
            </div>

            <ul>
              <li>✓ Unlimited Gym Access</li>
              <li>✓ Locker Facility</li>
              <li>✓ All Equipment</li>
              <li>✓ Personal Trainer</li>
            </ul>

            <button>Choose Plan</button>
          </div>

          <div className="price-card">
            <h3>Elite</h3>

            <div className="price">
              $59
              <span>/month</span>
            </div>

            <ul>
              <li>✓ Unlimited Gym Access</li>
              <li>✓ Premium Locker</li>
              <li>✓ All Equipment</li>
              <li>✓ Personal Trainer</li>
            </ul>

            <button>Choose Plan</button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div>
          <p className="section-label">START TODAY</p>

          <h2>
            Your Strongest Version
            <br />
            Starts Here.
          </h2>
        </div>

        <button className="primary-btn">Join FitZone</button>
      </section>

      {/* Contact */}
      <section className="contact section" id="contact">
        <div className="contact-info">
          <p className="section-label">CONTACT US</p>

          <h2>
            Let's Get
            <br />
            Started
          </h2>

          <p>Have questions about membership or training? Send us a message.</p>

          <div className="contact-details">
            <p>📍 Hyderabad, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ hello@fitzone.com</p>
          </div>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Email Address" />

          <input type="tel" placeholder="Phone Number" />

          <textarea placeholder="Your Message" rows="5"></textarea>

          <button className="primary-btn">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <div className="logo">
          FIT<span>ZONE</span>
        </div>

        <p>© 2026 FitZone. All Rights Reserved.</p>

        <div className="social">
          Instagram &nbsp; | &nbsp; Facebook &nbsp; | &nbsp; YouTube
        </div>
      </footer>
    </div>
  );
}

export default App;
