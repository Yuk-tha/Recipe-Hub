
import React from "react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-tag">✦ YOUR DAILY DOSE OF DELICIOUS</span>

        <h1>
          Discover Recipes
          <br />
          <span>Made With Love.</span>
        </h1>

        <p>
          Explore delicious recipes, discover new flavours, and find
          inspiration for your next homemade meal.
        </p>

        <a href="#recipes" className="hero-button">
          Explore Recipes <span>→</span>
        </a>

        <div className="hero-info">
          <div>
            <strong>500+</strong>
            <span>Recipes</span>
          </div>
          <div>
            <strong>50+</strong>
            <span>Food Categories</span>
          </div>
          <div>
            <strong>4.9★</strong>
            <span>User Rating</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
          alt="A delicious healthy food bowl"
        />
        <div className="hero-image-label">
          <span>🥗</span>
          <div>
            <strong>Fresh & Delicious</strong>
            <small>Made for food lovers</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
