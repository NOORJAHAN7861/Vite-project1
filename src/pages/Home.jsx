import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <h1>Welcome to the App</h1>
      <p>This app demonstrates React Router, a users list, and user detail pages.</p>
      <div className="actions">
        <Link to="/about" className="btn">Go to About</Link>
        <Link to="/users" className="btn primary">View Users</Link>
      </div>
    </section>
  );
}