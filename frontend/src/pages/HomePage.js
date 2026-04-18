//homepage.js
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from "../assets/IMG1.jpg";
import API from '../api/axios';

const HomePage = () => {

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      API.get('/posts')
        .then(res => setPosts(res.data))
        .finally(() => setLoading(false));
      }, []);
    
      return(
      <>
        {/* HERO SECTION */}
        <main>
          <section className="hero">
            <div className="hero-container">

              {/* IMAGE */}
              <div className="hero-image">
                <img src={img1} alt="A girl writing a poem"/>
              </div>

              {/* TEXT */}
              <div className="hero-text">
                <h2>Welcome to my Site!</h2>
                <h3>This is Jasmin and I'm a Writer</h3>
                <p>
                  This website showcases my passion for writing poems. Poems can be structured with rhythm and rhyme, or freeform, expressing thoughts without limits.
                </p>

                <h3>Explore the Site</h3>
                <p>
                  Visit the About page to read more about my journey, check out useful resources on the Contact page, or Sign up for updates on the Register page.
                </p>
              </div>
            </div>
          </section>
        </main>

      {/*POSTS SECTION BELOW */}
      <h2>Latest Posts</h2>
      <section className="home-posts">
          {loading ? (
            <p>Loading posts...</p>
          ) : posts.length === 0 ? (
            <p>No posts yet. Be the first to write one!</p>
          ) : (
            <div className='posts-grid'>
              {posts.map(post => (
                <div key={post._id} className='post-card'>
                  {post.image && (
                    <img src={`http://localhost:5000/uploads/${post.image}`} alt={post.title} />
                  )}
                  
                  <h3><Link to={`/posts/${post._id}`}>{post.title}</Link></h3>
                  <p>{post.body.substring(0, 120)}...</p>
                  <small>By {post.author?.name} · {new Date(post.createdAt).toLocaleDateString()}</small>
                </div>
              ))}
            </div>
          )}
      </section>
    
        {/* FOOTER */}
        <footer>
          <div className="footer-content">
            <p>Contact: jascampos@gmail.com | &copy; 2026 My Portfolio</p>
          </div>
        </footer>
    </>
  );
}
export default HomePage;
