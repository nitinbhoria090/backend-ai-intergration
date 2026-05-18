

import { useEffect, useState } from 'react';

const API_BASE = 'http://localhost:3000/api';

function App() {
  const [mode, setMode] = useState('login');
  const [page, setPage] = useState('auth');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadResult, setUploadResult] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (loggedIn) {
      setPage('feed');
      fetchPosts();
    }
  }, [loggedIn]);

  const handleAuth = async (event) => {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    const url = `${API_BASE}/auth/${mode}`;
    const body = { username, password };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || data.massage || 'Authentication failed.');
        setLoading(false);
        return;
      }

      setMessage(data.message || data.massage || `${mode} successful.`);
      if (mode === 'login') {
        setLoggedIn(true);
      }
      setUsername('');
      setPassword('');
    } catch (error) {
      setMessage('Unable to reach server.');
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async () => {
    setMessage('');
    try {
      const response = await fetch(`${API_BASE}/posts`, {
        credentials: 'include',
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || 'Unable to load posts.');
        setPosts([]);
        return;
      }

      setPosts(data.posts || []);
    } catch (error) {
      setMessage('Unable to load posts.');
      setPosts([]);
    }
  };

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setUploadResult(null);
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    setMessage('');
    setUploadResult(null);

    if (!file) {
      setMessage('Please choose an image to upload.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || 'Upload failed.');
        return;
      }

      setUploadResult(data.post || data);
      setMessage('Post created successfully.');
      setFile(null);
      fetchPosts();
    } catch (error) {
      setMessage('Unable to reach server.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setPage('auth');
    setPosts([]);
    setUploadResult(null);
    setMessage('Logged out successfully.');
  };

  return (
    <div className="page-shell">
      <div className="card insta-card">
        <header className="app-header">
          <div>
            <h1>InstaUpload</h1>
            <p className="subtitle">Login first, then use the upload page to post images.</p>
          </div>
          {loggedIn ? (
            <div className="page-nav">
              <button className={page === 'feed' ? 'active' : ''} onClick={() => setPage('feed')}>
                Feed
              </button>
              <button className={page === 'upload' ? 'active' : ''} onClick={() => setPage('upload')}>
                Upload
              </button>
              <button className="ghost" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="tabs">
              <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
                Login
              </button>
              <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>
                Register
              </button>
            </div>
          )}
        </header>

        {!loggedIn && (
          <form onSubmit={handleAuth} className="form-section">
            <label>
              Username
              <input value={username} onChange={(event) => setUsername(event.target.value)} required />
            </label>
            <label>
              Password
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </label>
            <button type="submit" disabled={loading}>{loading ? 'Sending...' : mode === 'login' ? 'Login' : 'Register'}</button>
          </form>
        )}

        {message && <p className="message">{message}</p>}

        {loggedIn && page === 'upload' && (
          <section className="upload-section">
            <h2>Upload to Feed</h2>
            <form onSubmit={handleUpload} className="form-section upload-box">
              <input type="file" accept="image/*" onChange={handleFileChange} />
              <button type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Create Post'}</button>
            </form>
            {uploadResult && (
              <div className="result-card">
                <p><strong>Caption:</strong> {uploadResult.caption}</p>
                <p><strong>Image URL:</strong> <a href={uploadResult.image} target="_blank" rel="noreferrer">View image</a></p>
              </div>
            )}
          </section>
        )}

        {loggedIn && page === 'feed' && (
          <section className="feed-grid">
            {posts.length === 0 ? (
              <div className="empty-state">
                <h2>No posts yet</h2>
                <p>Upload an image to see it appear here.</p>
              </div>
            ) : (
              posts.map((post) => (
                <article key={post._id} className="post-card">
                  <div className="post-header">
                    <span className="profile-pill">{post.user?.username || 'Unknown'}</span>
                    <span className="created-at">{new Date(post.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="post-image-wrap">
                    <img src={post.image} alt={post.caption || 'Uploaded post'} />
                  </div>
                  <div className="post-body">
                    <p>{post.caption}</p>
                  </div>
                </article>
              ))
            )}
          </section>
        )}
      </div>
    </div>
  );
}

export default App;
