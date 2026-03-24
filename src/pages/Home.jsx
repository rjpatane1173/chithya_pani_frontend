import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CreateRoom from '../components/CreateRoom';
import JoinRoom from '../components/JoinRoom';
import Instructions from '../components/Instructions';
import './Home.css';

const Home = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('create');

  // Switch to "Join" tab automatically if URL has a code
  useEffect(() => {
    if (searchParams.get('code')) {
      setActiveTab('join');
    }
  }, [searchParams]);

  return (
    <div className="home-container">
      <Instructions />
      
      {/* Background Effects */}
      <div className="bg-effect bg-purple"></div>
      <div className="bg-effect bg-blue"></div>

      {/* Main Centered Content */}
      <div className="home-content">
        <h1 className="home-title">Chithya-Pani</h1>

        <div className="home-card">
          <div className="tabs">
            <button
              className={activeTab === 'create' ? 'tab-btn active create' : 'tab-btn'}
              onClick={() => setActiveTab('create')}
            >
              ➕ Create
            </button>
            <button
              className={activeTab === 'join' ? 'tab-btn active join' : 'tab-btn'}
              onClick={() => setActiveTab('join')}
            >
              🔓 Join
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'create' ? <CreateRoom /> : <JoinRoom />}
          </div>
        </div>
      </div>

      {/* Footer Anchored to Bottom */}
      <div className="lobby-footer">
        <p style={{ margin: 0, fontSize: '0.85rem', color: '#a0aec0' }}>
          Created by{' '}
          <a 
            href="https://www.linkedin.com/in/rjpatane1173" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#818cf8', textDecoration: 'none', fontWeight: 'bold' }}
          >
            R J Patane
          </a>
        </p>
      </div>
    </div>
  );
};

export default Home;