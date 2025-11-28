import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section>
      <h1>About</h1>
      <p>
        This application uses React functional components, organized pages, and routing with react-router-dom.
      </p>
      <Link to="/" className="btn">Back to Home</Link>
    </section>
  );
}