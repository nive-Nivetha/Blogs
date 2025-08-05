import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function EditPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:8000/api/posts/${slug}/`).then(res => {
      setTitle(res.data.title);
      setContent(res.data.content);
    });
  }, [slug]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8000/api/posts/${slug}/`, { title, content }).then(() => {
      navigate(`/post/${slug}`);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h1 className="text-2xl font-bold">Edit Post</h1>
      <input value={title} onChange={e => setTitle(e.target.value)} className="w-full border p-2" required />
      <textarea value={content} onChange={e => setContent(e.target.value)} className="w-full border p-2" rows={6} required />
      <button type="submit" className="bg-green-500 text-white px-4 py-2">Update</button>
    </form>
  );
}
