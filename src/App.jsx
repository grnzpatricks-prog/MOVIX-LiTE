
import React, { useState } from 'react';
import {
  Home, Compass, Search, PlusSquare, User,
  Bell, Play, Heart, MessageCircle, Share2,
  Clapperboard, Menu, X
} from 'lucide-react';

const videos = [
  {
    id: 1,
    title: 'The Last Adventure',
    creator: 'MOVIX Studio',
    views: '12K views',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800',
    duration: '12:45'
  },
  {
    id: 2,
    title: 'Amazing African Stories',
    creator: 'African Films',
    views: '8.5K views',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800',
    duration: '18:20'
  },
  {
    id: 3,
    title: 'Action Movie Trailer',
    creator: 'Movie World',
    views: '25K views',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800',
    duration: '09:15'
  }
];

export default function App() {
  const [active, setActive] = useState('Home');
  const [search, setSearch] = useState('');
  const [liked, setLiked] = useState([]);
  const [selected, setSelected] = useState(null);

  const filtered = videos.filter(v =>
    v.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <Clapperboard size={30} />
          <span>MOV<span className="orange">IX</span></span>
        </div>
        <div className="header-actions">
          <button onClick={() => setActive('Search')}><Search /></button>
          <button onClick={() => setActive('Notifications')}><Bell /></button>
          <button className="login" onClick={() => setActive('Login')}>Sign in</button>
        </div>
      </header>

      <nav className="sidebar">
        {[
          ['Home', Home],
          ['Explore', Compass],
          ['Search', Search],
          ['Upload', PlusSquare],
          ['Profile', User]
        ].map(([name, Icon]) => (
          <button
            key={name}
            className={active === name ? 'nav-item active' : 'nav-item'}
            onClick={() => setActive(name)}
          >
            <Icon size={21} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <main className="main">
        {active === 'Home' && (
          <>
            <section className="hero">
              <div>
                <span className="eyebrow">YOUR WORLD OF VIDEOS</span>
                <h1>Discover.<br /><span>Watch. Share.</span></h1>
                <p>Explore amazing videos and stories on MOVIX.</p>
                <button className="primary" onClick={() => setActive('Explore')}>
                  Explore videos <Play size={17} fill="currentColor" />
                </button>
              </div>
            </section>

            <div className="section-heading">
              <h2>Trending videos</h2>
              <span>See all →</span>
            </div>

            <div className="video-grid">
              {filtered.map(video => (
                <article className="video-card" key={video.id}>
                  <div className="thumbnail" onClick={() => setSelected(video)}>
                    <img src={video.image} alt={video.title} />
                    <span className="duration">{video.duration}</span>
                    <span className="play-icon"><Play fill="white" /></span>
                  </div>
                  <div className="video-info">
                    <div>
                      <h3>{video.title}</h3>
                      <p>{video.creator} · {video.views}</p>
                    </div>
                    <button
                      className={liked.includes(video.id) ? 'liked' : ''}
                      onClick={() => setLiked(old =>
                        old.includes(video.id)
                          ? old.filter(id => id !== video.id)
                          : [...old, video.id]
                      )}
                    >
                      <Heart fill={liked.includes(video.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {active === 'Search' && (
          <section className="page">
            <h1>Search MOVIX</h1>
            <input
              placeholder="Search videos..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="video-grid">
              {filtered.map(video => (
                <article className="video-card" key={video.id}>
                  <img src={video.image} alt={video.title} />
                  <h3>{video.title}</h3>
                </article>
              ))}
            </div>
          </section>
        )}

        {active === 'Explore' && (
          <section className="page">
            <h1>Explore MOVIX</h1>
            <p>Discover videos from creators around the world.</p>
            <div className="video-grid">
              {videos.map(video => (
                <article className="video-card" key={video.id}>
                  <img src={video.image} alt={video.title} />
                  <h3>{video.title}</h3>
                </article>
              ))}
            </div>
          </section>
        )}

        {active === 'Upload' && (
          <section className="page">
            <h1>Upload your video</h1>
            <p>Sign in to share your videos with the MOVIX community.</p>
            <button className="primary" onClick={() => setActive('Login')}>Sign in to upload</button>
          </section>
        )}

        {active === 'Profile' && (
          <section className="page">
            <h1>Your profile</h1>
            <p>Sign in to create your MOVIX profile.</p>
            <button className="primary" onClick={() => setActive('Login')}>Sign in</button>
          </section>
        )}

        {(active === 'Login' || active === 'Notifications') && (
          <section className="page">
            <h1>{active === 'Login' ? 'Welcome to MOVIX' : 'Notifications'}</h1>
            <p>{active === 'Login' ? 'Sign in or create an account to join MOVIX.' : 'You have no notifications yet.'}</p>
            {active === 'Login' && (
              <button className="primary" onClick={() => setActive('Profile')}>Continue</button>
            )}
          </section>
        )}
      </main>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}><X /></button>
            <h2>{selected.title}</h2>
            <p>{selected.creator}</p>
            <div className="player-placeholder">
              <Play size={48} fill="white" />
              <p>Video player coming soon</p>
            </div>
          </div>
        </div>
      )}

      <footer>MOVIX © 2026 · Watch. Upload. Share.</footer>
    </div>
  );
}
