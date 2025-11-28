import { useParams, useNavigate, Link } from 'react-router-dom';
import { users } from '../data/users.js';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <section>
        <h1>User not found</h1>
        <Link to="/users" className="btn">Back to Users</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>User Detail</h1>
      <div className="card">
        <div className="row">
          <span className="label">Name:</span>
          <span>{user.name}</span>
        </div>
        <div className="row">
          <span className="label">Email:</span>
          <span>{user.email}</span>
        </div>
        <div className="actions">
          <button className="btn" onClick={() => navigate(-1)}>Go Back</button>
          <Link to="/users" className="btn">Users List</Link>
        </div>
      </div>
    </section>
  );
}