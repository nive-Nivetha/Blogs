import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8000/api/posts/', { title, content }).then(() => {
      navigate('/');
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h1 className="text-2xl font-bold">Create Post</h1>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" className="w-full border p-2" required />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Content" className="w-full border p-2" rows={6} required />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2">Save</button>
    </form>
  );
}