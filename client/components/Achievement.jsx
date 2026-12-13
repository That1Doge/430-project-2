import React from 'react';

const Achievements = ({quests = [] }) => {
    const completedQuests = quests.filter(
        (quest) => quest.status === 'Completed'
    );

    const gamesCompleted = new Set(
        completedQuests.map((quest) => quest.game?._id).filter(Boolean)
    ).size;
    
    const hardAchievements = completedQuests.filter(
        (quest) => quest.difficulty === 'Hard'
    ).length;

    const completionRate = quests.length > 0 ? Math.round((completedQuests.length / quests.length) * 100) : 0;

    const sortedAchievements = [...completedQuests].sort(
        (a,b) => new Date(b.completedDate || 0) - new Date(a.completedDate || 0)
    );

    return (
        <div className='achievements-page'>
            <div className='page-header'>
                <div>
                    <h2>My Achievements</h2>
                    <p>Look back at the quests you've completed.</p>
                </div>
            </div>

            <div className='dashboard-stats'>
                <article className='stat-card'>
                    <h3>Total Achievements</h3>
                    <p>{completedQuests.length}</p>
                </article>

                <article className='stat-card'>
                    <h3>Games with Completed Quests</h3>
                    <p>{gamesCompleted}</p>
                </article>

                <article className='stat-card'>
                    <h3>Hard Achievements</h3>
                    <p>{hardAchievements}</p>
                </article>

                <article className='stat-card'>
                    <h3>Completion Rate</h3>
                    <p>{completionRate}</p>
                </article>
            </div>

            <section className='achievements-list'>
                <h2>Completed Quests</h2>

                {sortedAchievements.length === 0 ? (
                    <div className='empty-state'>
                        <h3>No achievements yet</h3>
                        <p>
                            You haven't completed any quests yet.
                            Keep making progress, and your achievements
                            will appear here!
                        </p>
                    </div>
                ) : (
                    <div className='quests-list'>
                        {sortedAchievements.map((quest) => (
                            <article
                                className='quest-card'
                                key={quest._id}
                            >
                                <h3>{quest.title}</h3>

                                <p>
                                    <strong>Game: </strong>{' '}
                                    {quest.game?.title || 'Unknown Game'}
                                </p>

                                <p>
                                    <strong>Category: </strong>{' '}
                                    {quest.category}
                                </p>

                                <p>
                                    <strong>Difficulty: </strong>{' '}
                                    {quest.difficulty}
                                </p>

                                <p>
                                    <strong>Completed: </strong>{' '}
                                    {quest.completedDate ? new Date(quest.completedDate).toLocaleDateString() : 'Date unavailable'}
                                </p>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    )

}

export default Achievements;