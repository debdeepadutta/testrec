import API from "../api";
import React, { useState } from 'react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  if (isSignUp && password !== confirmPassword) {
    alert("Passwords don't match!");
    setIsLoading(false);
    return;
  }

  try {
    const response = await fetch(`http://localhost:5000/api/${isSignUp ? "register" : "login"}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        isSignUp
          ? { name: `${firstName} ${lastName}`, email, password } // register payload
          : { email, password } // login payload
      ),
    });

    const data = await response.json();
    setIsLoading(false);

    if (!response.ok) {
      alert(data.error || "Something went wrong");
      return;
    }

    console.log("✅ Success:", data);
    alert(isSignUp ? "Account created successfully!" : "Login successful!");

    // Optionally store JWT token in localStorage
    if (data.token) {
      localStorage.setItem("token", data.token);
    }
  } catch (err) {
    console.error("❌ Request error:", err);
    setIsLoading(false);
    alert("Failed to connect to server");
  }
};

  // Fixed event handlers with proper typing
  const handleGoogleMouseOver = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = '#f5f5f5';
  };

  const handleGoogleMouseOut = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = 'white';
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = '#1976d2';
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = '#dcdfe6';
  };

  const toggleFormMode = () => {
    setIsSignUp(!isSignUp);
    // Reset form fields when toggling
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFirstName('');
    setLastName('');
  };

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '220vh',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      overflow: 'hidden',
      
    }}>
      {/* Left side with professional image */}
      <div style={{
        flex: 1,
        backgroundImage: `url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '40px',
        color: 'white',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.85) 0%, rgba(13, 71, 161, 0.9) 100%)',
          zIndex: 0
        }}></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ 
            fontSize: '2rem', 
            marginBottom: '20px',
            fontWeight: '600'
          }}>Connect with Top Talent</h2>
          <p style={{ 
            fontSize: '1.1rem',
            lineHeight: '1.6',
            maxWidth: '500px'
          }}>Access our exclusive platform to find the perfect candidates for your organization.</p>
        </div>
      </div>

      {/* Right side with login/signup form */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: '#fafafa'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '430px',
          backgroundColor: 'white',
          padding: '45px 40px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)',
          border: '1px solid #eaeaea'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '10px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="#1976d2" style={{ marginBottom: '15px' }}>
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
            <h1 style={{
              marginBottom: '8px',
              color: '#2c3e50',
              fontSize: '28px',
              fontWeight: '600'
            }}>Job Recruiter Portal</h1>
            <p style={{ 
              color: '#7f8c8d', 
              marginBottom: '30px',
              fontSize: '15px'
            }}>{isSignUp ? 'Create a new account' : 'Sign in to access your account'}</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
            {isSignUp && (
              <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    color: '#34495e',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    required={isSignUp}
                    style={{
                      width: '100%',
                      padding: '14px',
                      border: '1px solid #dcdfe6',
                      borderRadius: '6px',
                      fontSize: '15px',
                      transition: 'border 0.3s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    color: '#34495e',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    required={isSignUp}
                    style={{
                      width: '100%',
                      padding: '14px',
                      border: '1px solid #dcdfe6',
                      borderRadius: '6px',
                      fontSize: '15px',
                      transition: 'border 0.3s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                </div>
              </div>
            )}

            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                color: '#34495e',
                fontSize: '14px',
                fontWeight: '500'
              }}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                style={{
                  width: '100%',
                  padding: '14px',
                  border: '1px solid #dcdfe6',
                  borderRadius: '6px',
                  fontSize: '15px',
                  transition: 'border 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
              />
            </div>

            <div style={{ marginBottom: isSignUp ? '20px' : '25px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  color: '#34495e',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>Password</label>
                {!isSignUp && (
                  <a href="/forgot-password" style={{ 
                    color: '#1976d2', 
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontWeight: '500'
                  }}>Forgot Password?</a>
                )}
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={{
                  width: '100%',
                  padding: '14px',
                  border: '1px solid #dcdfe6',
                  borderRadius: '6px',
                  fontSize: '15px',
                  transition: 'border 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
              />
            </div>

            {isSignUp && (
              <div style={{ marginBottom: '25px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  color: '#34495e',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required={isSignUp}
                  style={{
                    width: '100%',
                    padding: '14px',
                    border: '1px solid #dcdfe6',
                    borderRadius: '6px',
                    fontSize: '15px',
                    transition: 'border 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              style={{
                padding: '14px',
                backgroundColor: isLoading ? '#b0bec5' : '#1976d2',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: isLoading ? 'default' : 'pointer',
                marginBottom: '20px',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'background-color 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {isLoading ? (
                <>
                  <svg style={{ width: '20px', height: '20px', marginRight: '8px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" fill="none"></path>
                  </svg>
                  {isSignUp ? 'Creating account...' : 'Logging in...'}
                </>
              ) : (isSignUp ? 'Create Account' : 'Login')}
            </button>
          </form>

          <div style={{ 
            textAlign: 'center', 
            marginBottom: '25px',
            position: 'relative'
          }}>
            <div style={{ 
              borderTop: '1px solid #e0e0e0', 
              margin: '20px 0',
              position: 'relative' 
            }}>
              <span style={{ 
                position: 'absolute', 
                top: '-10px', 
                left: '50%', 
                transform: 'translateX(-50%)', 
                backgroundColor: 'white', 
                padding: '0 15px', 
                color: '#7f8c8d',
                fontSize: '13px'
              }}>Or continue with</span>
            </div>
          </div>

          <button
            style={{
              padding: '12px',
              backgroundColor: 'white',
              color: '#757575',
              border: '1px solid #ddd',
              borderRadius: '6px',
              cursor: 'pointer',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '15px',
              fontWeight: '500',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={handleGoogleMouseOver}
            onMouseOut={handleGoogleMouseOut}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" style={{ marginRight: '10px' }}>
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Connect with Google
          </button>

          <p style={{ 
            textAlign: 'center', 
            marginTop: '30px',
            color: '#7f8c8d',
            fontSize: '14px'
          }}>
            {isSignUp ? 'Already have an account?' : 'No account?'} 
            <button 
              onClick={toggleFormMode}
              style={{ 
                color: '#1976d2', 
                textDecoration: 'none',
                fontWeight: '500',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0',
                marginLeft: '5px'
              }}
            >
              {isSignUp ? 'Sign in' : 'Create new account'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;