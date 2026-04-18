//aboutpage.js
import img2 from "../assets/IMG2.jpg";
import img3 from "../assets/IMG3.jpg";
import "../index.css";

function AboutPage() {

  return (
    <>
      {/* MAIN CONTENT */}
      <main>
        <div className="page-header">
          <h1>About My Passion</h1>
        </div>

        {/* SECTION 1 */}
        <section>
          <div className="section-content">
            <h2>What I Love About Writing a Poem</h2>

            <div className="image-wrapper">
              <img src={img2} alt="Writing poetry" />
            </div>

            <p>
              Writing a poem immerses you in a moment and makes you see it.
              It helps me express my thoughts and emotions in a way that I can't
              always do in regular conversation. I also love the sound techniques,
              the rhyme, and the rhythm of every poem I make. When I write, I feel
              the truest version of myself.
            </p>
          </div>
        </section>

        {/* SECTION 2 */}
        <section>
          <div className="section-content">
            <h2>My Learning Journey</h2>

            <div className="image-wrapper">
              <img src={img3} alt="Learning journey"/>
            </div>

            <ol>
              <li>It all started when I was a grade eight student.</li>
              <li>
                Our Filipino teacher introduced Haiku and Tanka (traditional
                Japanese poetry).
              </li>
              <li>She gave us a task to write a poem on a chosen topic.</li>
              <li>
                At first, it was hard because I had no idea how to write a poem.
              </li>
              <li>
                From that day on, ideas kept coming, and I slowly learned to love writing.
              </li>
            </ol>
          </div>
        </section>
      </main>
            <blockquote>
              "Writing a poem is discovering." – Robert Frost
            </blockquote>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <p>Contact: jascampos@gmail.com | &copy; 2026 My Portfolio</p>
        </div>
      </footer>
    </>
  );
}

export default AboutPage;