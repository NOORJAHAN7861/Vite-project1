import { Link } from 'react-router-dom';
import { users } from '../data/users.js';

export default function Users() {
  return (
    <section>
      <h1>Users</h1>
      <ul className="user-list">
        {users.map((u) => (
          <li key={u.id} className="user-item">
            <div>
              <strong>{u.name}</strong>
              <div className="muted">{u.email}</div>
            </div>
            <Link to={`/users/${u.id}`} className="btn small">Details</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}