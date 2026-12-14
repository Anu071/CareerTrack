
import { useState } from 'react';

function AuthForm({ onLogin, onRegister }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        await onLogin({ email, password });
      } else {
        await onRegister({ name, email, password });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    }
  }

  return (
    <section className="auth-container">
      <h2>{isLogin ? 'Login to CareerTrack' : 'Create Account'}</h2>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="auth-error">{error}</p>}

        <button type="submit">
          {isLogin ? 'Login' : 'Register'}
        </button>
      </form>

      <p>
        {isLogin ? "Don't have an account?" : 'Already have an account?'}
        {' '}
        <button
          type="button"
          onClick={() => {
            setIsLogin(!isLogin);
            setError('');
          }}
        >
          {isLogin ? 'Register' : 'Login'}
        </button>
      </p>
    </section>
  );
}

export default AuthForm;
