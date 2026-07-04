// Error.jsx
import { Link } from 'react-router-dom';

export default function Error() {
  return (
    <div className="error-page">
      <p className="error-code">404 · NOT FOUND</p>
      <h1 className="error-title">접속할 수 없는 페이지입니다.</h1>
      <Link to="/" className="error-link">Home으로 이동</Link>
    </div>
  );
}
