import React, { useEffect,useState } from 'react';
import Sidebar from '../components/Sidebar';
import '../styles/dashboard.css';
import Games from './Games';
import Quests from './Quests';

const Dashboard = ({ user, onLogout }) => {
  const [activePage, setActivePage] = useState('dashboard');
  const [games, setGames] = useState([]);
  const [quests, setQuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const pageTitles = {
    dashboard: 'Dashboard',
    games: 'My Games',
    quests: 'Quests',
    achievements: 'Achievements',
  };

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [gamesResponse, questsResponse] = await Promise.all([
          fetch('/api/games'),
          fetch('/api/quests'),
        ]);

        const gamesData = await gamesResponse.json();
        const questsData = await questsResponse.json();

        if(!gamesResponse.ok) {
          throw new Error(gamesData.error || 'Unable to retrieve games.');
        }

        if(!questsResponse.ok) {
          throw new Error(questsData.errror || 'Unable to retrieve quests');
        }

        setGames(gamesData.games);
        setQuests(questsData.quests);
      } catch(err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const activeQuests = quests.filter(
    (quest) => quest.status === 'Active'
  );

  const completedQuests = quests.filter(
    (quest) => quest.status === 'Completed'
  );

  const overallCompletion = quests.length > 0 ? Math.round(
    quests.reduce((total, quest) => total + quest.progress, 0) /quests.length
  ) : 0;

  const recentQuests = [...quests].sort((a,b) => new Date(b.updatedDate) - new Date(a.updatedDate)).slice(0, 5);

  return (
    <div className="dashboard-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <header className='dashboard-header'>
          <div>
            <h1>{pageTitles[activePage]}</h1>
            <p>Welcome back, {user.username}!</p>
          </div>
        </header>

        {activePage === 'dashboard' && (
          <section className='dashboard-content'>
            {loading ? (
              <p>Loading dashboard...</p>
            ) : error ? (
              <p className='error-message'>{error}</p>
            ) : (
              <>
                <div className='dashboard-stats'>
                  <article className='stat-card'>
                    <h3>Total Games</h3>
                    <p>{games.length}</p>
                  </article>

                  <article className='stat-card'>
                    <h3>Active Quests</h3>
                    <p>{activeQuests.length}</p>
                  </article>

                  <article className='stat-card'>
                    <h3>Completed Quests</h3>
                    <p>{completedQuests.length}</p>
                  </article>

                  <article className='stat-card'>
                    <h3>Overall Completion</h3>
                    <p>{overallCompletion}%</p>
                  </article>
                </div>

                <section className='recent-quests'>
                  <h2>Recently Updated Quests</h2>

                  {recentQuests.length === 0? (
                    <p>You haven't created any quests yet.</p>
                  ) : (
                    <div className='recent-quests-list'>
                      {recentQuests.map((quest) => (
                        <article
                          className='recent-quest-card'
                          key={quest._id}
                        >
                          <h3>{quest.title}</h3>

                          <p>
                            {quest.game?.title || 'Unknown Game'}
                          </p>

                          <p>
                            Status: {quest.status}
                          </p>

                          <p>
                            Progress: {quest.progress}%
                          </p>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </>
            )}
          </section>
        )}
      
        {activePage === 'games' && (
          <Games />
        )}

        {activePage === 'quests' && (
          <Quests />
        )}

        {activePage === 'achievements' && (
          <section className='dashboard-content'>
            <p>Achievements will be available soon.</p>
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
