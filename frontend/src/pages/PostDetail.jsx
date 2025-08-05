import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function PostDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/posts/${slug}/`)
      .then(res => setPost(res.data))
      .catch(err => console.error(err));
  }, [slug]);

  const handleDelete = () => {
    axios.delete(`http://localhost:8000/api/posts/${slug}/`).then(() => {
      navigate('/');
    });
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
      <p className="mb-4">{post.content}</p>
      <Link to={`/edit/${post.slug}`} className="mr-4 text-blue-500">Edit</Link>
      <button onClick={handleDelete} className="text-red-500">Delete</button>
    </div>
  );
}
