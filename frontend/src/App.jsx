import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';

function App() {
  return (
    <div className="p-6 font-sans">
      <nav className="mb-6">
        <Link to="/" className="mr-4">Home</Link> | {' '}
        <Link to="/create">New Post</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/post/:slug" element={<PostDetail />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/edit/:slug" element={<EditPost />} />
      </Routes>
    </div>
  );
}

export default App;
