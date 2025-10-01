// import { Link } from "react-router-dom";
// import "./Navbar.css";

// export default function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="logo">Cosmic Catalog</div>
//       <div className="nav-links">
//         <Link to="/">Home</Link>
//         <Link to="/watchlist">Watchlist</Link>
//       </div>
//       <button className="signin-btn">Sign In</button>
//       <button className="signin-btn">Log in</button>
//     </nav>
//   );
// }

//

import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="logo">Movie store </div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/watchlist">Watchlist</Link>
        </div>

        <div className="auth-buttons">
          <button className="signin-btn" onClick={() => setShowSignIn(true)}>
            Sign In
          </button>
          <button className="signin-btn" onClick={() => setShowLogin(true)}>
            Log In
          </button>
        </div>
      </nav>

      {showSignIn && (
        <div className="signin-overlay" onClick={() => setShowSignIn(false)}>
          <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Sign In</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Account Created Successfully!");
                setShowSignIn(false);
              }}
            >
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>
              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="forgot-password">
                <p
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setShowSignIn(false);
                    setShowForgot(true);
                  }}
                >
                  Forgot Password?
                </p>
              </div>

              <button type="submit" className="submit-btn">
                Sign Up
              </button>
              <button
                type="button"
                className="close-btn"
                onClick={() => setShowSignIn(false)}
              >
                Close
              </button>
            </form>
          </div>
        </div>
      )}

      {showLogin && (
        <div className="signin-overlay" onClick={() => setShowLogin(false)}>
          <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Log In</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Logged In Successfully!");
                setShowLogin(false);
              }}
            >
              <div className="input-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>
              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="forgot-password">
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setShowLogin(false);
                    setShowForgot(true);
                  }}
                >
                  Forgot Password?
                </button>
              </div>

              <button type="submit" className="submit-btn">
                Log In
              </button>
              <button
                type="button"
                className="close-btn"
                onClick={() => setShowLogin(false)}
              >
                Close
              </button>
            </form>
          </div>
        </div>
      )}

      {/*  Forgot Password Modal */}
      {showForgot && (
        <div className="signin-overlay" onClick={() => setShowForgot(false)}>
          <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Forgot Password</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Password reset link sent!");
                setShowForgot(false);
              }}
            >
              <div className="input-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>
              <button type="submit" className="submit-btn">
                Send Reset Link
              </button>
              <button
                type="button"
                className="close-btn"
                onClick={() => setShowForgot(false)}
              >
                Close
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
