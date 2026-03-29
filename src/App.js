import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="container">
      <header className="header">
        <div className="logo" onClick={() => setCurrentPage('home')} style={{ cursor: 'pointer' }}>
          <span className="terminal-prompt">~$</span>
          <span className="logo-text"> Yu's blog</span>
          <span className="cursor"></span>
        </div>
        
        <nav className="nav">
          <a href="#about" onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}>About</a>
        </nav>
      </header>

      <main className="content">
        {currentPage === 'home' ? (
          <article className="post-content">
            <div className="post-header">
              <h1>Hello World! <span className="wave">👋</span></h1>
              <div className="post-meta">
                <span>📅 March 29, 2026</span>
              </div>
            </div>
            
            <p>
              Welcome to my new personal website! This is my first post. 
              I built this site using React and styled it with a minimalist, terminal-inspired theme. This theme is inspired by <a href='https://github.com/rhazdon/hugo-theme-hello-friend-ng' target='_blank' rel='noopener noreferrer'>hello-friend-ng</a>
            </p>
            <p>
              This website originated from an assignment, setting up this website was a great learning experience. 
            </p>
            <p>
              I learned how to structure a React application, 
              apply custom CSS for a dark mode aesthetic, and finally deploy the whole project to GitHub Pages. 
            </p>
            <p>
              My main goal for this course is to learn practical cybersecurity knowledge. 
              In the future, I hope to apply these skills to become a successful software developer.
            </p>
            <p>
              Feel free to check out the <a href="#about" onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}>About</a> page to learn more about who I am and what I do. 
            </p>
          </article>
        ) : (
          /* ================= About page ================= */
          <article className="post-content">
            <div className="post-header">
              <h1>About Me</h1>
            </div>
            
            <p>
              Hello, my name is Yu, and I am originally from Taiwan.
            </p>
            <p>
              Currently, I am a first-year master's student studying in the Cybersecurity department.
            </p>
            <p>
              In my free time, my biggest interests include coding, playing games, watching movies, and traveling. 
            </p>

            <h2>Quick Facts</h2>
            <ul>
              <li><strong>Location:</strong> Taiwan</li>
              <li><strong>Major:</strong> Cybersecurity & Computer Science</li>
              <li><strong>Hobbies:</strong> Coding, Traveling </li>
            </ul>
          </article>
        )}
      </main>

    </div>
  );
}
export default App;