import projects from "./projects.json";
import { asset } from "../site.mjs";

export default function Portfolio() {
  return (
    <>
    {/* Main page content */}
    <main>
      {/* Hero: profile picture + intro text */}
      <section id="home" className="hero fade-up">
        <div className="avatar">
          <img src={asset("pfp.jpg")} alt="Rishi profile photo" />
        </div>
        <div>
          <h1>Hi, I'm Rishi.</h1>
          <p className="lead">
            Developer & motion designer crafting intelligent web apps and cinematic animations for digital products.
          </p>
        </div>
      </section>

      {/* About section */}
      <section id="about" className="about fade-up">
        <h2 className="section-title">About</h2>
        <p>
        I build things with code and explain them with motion.

I enjoy solving practical problems by combining development and animation — from interfaces and prototypes to clear visual storytelling. My approach is simple:
<strong>ship fast, keep quality high, and make work people actually use and understand.</strong>
        </p>
        <div className="photo-grid" aria-label="Highlights">
          <figure className="media-tile tall">
            <img src={asset("1.JPG")} alt="Rishi on a wooded trail" loading="lazy" />
          </figure>
          <figure className="media-tile portrait">
            <video autoPlay muted loop playsInline preload="metadata" aria-label="Highlight video 2">
              <source src={asset("2.MP4")} type="video/mp4" />
            </video>
          </figure>
          <figure className="media-tile portrait">
            <video autoPlay muted loop playsInline preload="metadata" aria-label="Highlight video 3">
              <source src={asset("3.mp4")} type="video/mp4" />
            </video>
          </figure>
          <figure className="media-tile short">
            <img src={asset("real-5.jpg")} alt="Croissant on a red plate" loading="lazy" />
          </figure>
          <figure className="media-tile short">
            <video autoPlay muted loop playsInline preload="metadata" aria-label="Highlight video 4">
              <source src={asset("4.mp4")} type="video/mp4" />
            </video>
          </figure>
          <figure className="media-tile portrait">
            <video autoPlay muted loop playsInline preload="metadata" aria-label="Highlight video 6">
              <source src={asset("6.mp4")} type="video/mp4" />
            </video>
          </figure>
        </div>
      </section>

      {/* Work experience timeline */}
      <section id="experience" className="fade-up">
        <h2 className="section-title">Work Experience</h2>
        <div className="split-list">
          <article className="item">
            <div>
              <h3>Freelance Motion Graphic Designer </h3>
              <p>Created product animations, explainer videos, and UI visuals for client projects. Worked from concept to final delivery, focusing on clarity, pacing, and clean visual communication.</p>
            </div>
            <span className="dates">2023 - Present</span>
          </article>
          <article className="item">
            <div>
              <h3>Video Editor · DSC </h3>
              <p>Create and edit engaging reels and short-form social media videos.</p>
            </div>
            <span className="dates">2025 - Present</span>
          </article>
          <article className="item">
            <div>
              <h3>Intern · Brewing Gadgets Dubai </h3>
              <p>Worked as an intern in Dubai, where I created motion graphics videos and set up AI DM automation.</p>
            </div>
            <span className="dates">Jul 2025 - Aug 2025</span>
          </article>
        </div>
      </section>

      {/* Project cards section */}
      <section id="projects" className="fade-up">
        <div className="projects-header">
          <span className="pill">My Projects</span>
          <h2 className="section-title">Latest Work</h2>
          <p>Selected projects blending visual polish, performance, and production-ready code.</p>
        </div>

        <div className="projects-grid">
          {projects.map(({ name, description, media, tags, url }) => (
            <article className="card" key={name}>
              {media.endsWith(".png") ? (
                <div className="cover cover-shot">
                  <img src={asset(media)} alt="TakeSpot pay-to-rank leaderboard" loading="lazy" />
                </div>
              ) : (
                <div className="cover">
                  <video src={asset(media)} autoPlay muted loop playsInline preload="metadata" aria-label={name + " demo"} />
                </div>
              )}
              <div className="card-body">
                <h3>{name}</h3>
                <p>{description}</p>
                <div className="tags">
                  {tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <div className="card-actions">
                  <a className="btn" href={url} target="_blank" rel="noopener noreferrer" aria-label={"View " + name + " project"}>View Project</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact section */}
      <section id="contact" className="contact fade-up">
        <span className="pill">Contact</span>
        <h2 className="section-title">Get in Touch</h2>
        <p>
          Available for coding and motion graphics work, freelance projects, or collaborations. <a href="mailto:rishiyk@gmail.com">rishiyk@gmail.com</a>.
        </p>
        <div className="contact-links">
          <a className="social-link instagram" href="https://www.instagram.com/rishi.yk/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a className="social-link linkedin" href="https://www.linkedin.com/in/rishi-yk/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </section>
    </main>

    {/* Sticky navigation: jumps to each section id */}
    <nav className="dock" aria-label="Section navigation">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#experience">Work</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
    </>
  );
}
