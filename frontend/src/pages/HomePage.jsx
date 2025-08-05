import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/posts/')
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Posts</h1>
      {posts.map(post => (
        <div key={post.id} className="mb-3">
          <Link to={`/post/${post.slug}`} className="text-lg text-blue-600">
            {post.title}
          </Link>
        </div>
      ))}
    </div>
  );
}
