import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Not so cool website</h1>
        <p>
          I definitely needed a cool website to showcase something, so I
          created this one! Will be working on making it cooler every day.
        </p>
        <button>This button does nothing</button>
      </div>

      <div className="hero-image">
  <div className="image-bg"></div>

  <img
    src="https://wallpapers.com/images/high/1920-x-1080-anime-minato-namikaze-c6cvfwnzkwqi5127.webp"
    alt="Website preview"
  />
</div>
    </section>
  );
}

export default Hero;
