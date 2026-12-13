import React, { useState } from 'react';
import '../styles/achievements.css'

const Achievements = ({ quests = [], games = [] }) => {
    const [selectedGame, setSelectedGame] = useState('All');
    const [selectedDifficulty, setSelectedDifficulty] = useState('All');
    const [selectedCatergory, setSelectedCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('Newest');

    const completedQuests = quests.filter(
        (quest) => quest.status === 'Completed'
    );

    const categories = [
        ...new Set(
            completedQuests.map((quest) => quest.category).filter(Boolean)
        )
    ].sort();

    const filteredAchievements = completedQuests.filter((quest) => {
        const matchesGame = selectedGame === 'All' || quest.game?._id === selectedGame;

        const matchesDifficulty = selectedDifficulty === 'All' || quest.difficulty === selectedDifficulty;

        const matchesCategory = selectedCatergory === 'All' || quest.category === selectedCatergory;

        return matchesGame && matchesDifficulty && matchesCategory;
    });

    const gamesCompleted = new Set(
        completedQuests.map((quest) => quest.game?._id).filter(Boolean)
    ).size;

    const hardAchievements = completedQuests.filter(
        (quest) => quest.difficulty === 'Hard'
    ).length;

    const completionRate = quests.length > 0 ? Math.round((completedQuests.length / quests.length) * 100) : 0;

    const sortedAchievements = [...filteredAchievements].sort((a, b) => {
        const dateA = new Date(a.completedDate || 0);
        const dateB = new Date(b.completedDate || 0);

        return sortOrder === 'Newest' ? dateB - dateA : dateA - dateB;

    });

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
                    <p>{completionRate}%</p>
                </article>
            </div>

            <section className='achievements-list'>
                <h2>Completed Quests</h2>

                <div className='achievement-filters'>
                    <label htmlFor="game-filter">
                        Filter by Game:
                    </label>

                    <select
                        id='game-filter'
                        value={selectedGame}
                        onChange={(e) => setSelectedGame(e.target.value)}
                    >
                        <option value="All">All Games</option>

                        {games.map((game) => (
                            <option key={game._id} value={game._id}>
                                {game.title}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="difficulty-filter">
                        Filter by Difficulty:
                    </label>

                    <select
                        id='difficulty-filter'
                        value={selectedDifficulty}
                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                    >
                        <option value="All">All Difficulties</option>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                    </select>

                    <label htmlFor="category-filter">
                        Filter by Category:
                    </label>
                    <select
                        id='category-filter'
                        value={selectedCatergory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>

                        {categories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>

                    <label htmlFor="sort-order">
                        Sort By Completion Date:
                    </label>

                    <select 
                        id="sort-order"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="Newest">Newest First</option>
                        <option value="Oldest">Oldest First</option>
                    </select>

                </div>

                {sortedAchievements.length === 0 ? (
                    <div className='empty-state'>
                        <h3>No achievements yet</h3>
                        <p>
                            {selectedGame === 'All' ? "You haven't completed any quests yet." : "You haven't completed any quests yet for this game."}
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