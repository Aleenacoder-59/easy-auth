import  { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

export default function Authform() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return (
      password.length >= minLength &&
      hasUpperCase &&
      hasLowerCase &&
      hasNumber &&
      hasSpecialChar
    );
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    let errs = {};
    if (!formData.email) {
      errs.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errs.email = 'Invalid email format';
    }
    if (!formData.password) {
      errs.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      errs.password =
        'Password must be at least 8 characters long, contain uppercase, lowercase, number, and special character';
    }
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      
      if (formData.email === 'test@example.com' && formData.password === 'Password@123') {
        toast.success('Login successful!');
      } else {
        toast.error('Invalid email or password.');
      }
    } else {
      toast.error('Please check your login credentials.');
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    let errs = {};

    if (!formData.name.trim()) {
      errs.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errs.email = 'Invalid email format';
    }

    if (!formData.password.trim()) {
      errs.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      errs.password =
        'Password must be at least 8 characters long, contain uppercase, lowercase, number, and special character';
    }

    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      toast.success('Signup successful!');
    } else {
      toast.error('Please check your details.');
    }
  };

  const handleToggle = (isLoginMode) => {
    setIsLogin(isLoginMode);
    setErrors({});
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div className="container">
      <div className={`form-container ${isLogin ? 'login' : 'signup'}`}>
        <div className="form-toggle">
          <button className={isLogin ? 'active' : ''} onClick={() => handleToggle(true)}>
            Login
          </button>
          <button className={!isLogin ? 'active' : ''} onClick={() => handleToggle(false)}>
            Signup
          </button>
        </div>

        {isLogin ? (
          <form className="form" onSubmit={handleLogin}>
            <h2>Login</h2>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span style={{ color: 'red', fontSize: '12px' }}>{errors.email}</span>}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span style={{ color: 'red', fontSize: '12px' }}>{errors.password}</span>}
            <a href="#">Forgot Password?</a>
            <button type="submit">Login</button>
            <p>
              Not a member? <a href="#" onClick={() => handleToggle(false)}>Signup now</a>
            </p>
          </form>
        ) : (
          <form className="form" onSubmit={handleSignup}>
            <h2>SignUp</h2>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span style={{ color: 'red', fontSize: '12px' }}>{errors.name}</span>}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span style={{ color: 'red', fontSize: '12px' }}>{errors.email}</span>}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span style={{ color: 'red', fontSize: '12px' }}>{errors.password}</span>}
            <button type="submit">SignUp</button>
          </form>
        )}
      </div>
      <Toaster position="top-center" />
    </div>
  );
}