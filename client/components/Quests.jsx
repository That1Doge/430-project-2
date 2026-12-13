import React, {useEffect, useState } from 'react';
import QuestForm from './QuestForm';
import '../styles/quests.css'

const Quests = () => {
    const [quests, setQuests] = useState([]);
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingQuest, setEditingQuest] = useState(null);

    const loadQuests = async () => {
        try {
            const response = await fetch('/api/quests');
            const data = await response.json();

            if(!response.ok) {
                throw new Error(data.error || 'Unable to retrieve quests');
            }

            setQuests(data.quests);
        } catch(err) {
            setError(err.message);
        }
    };

    const loadGames = async () => {
        try {
            const response = await fetch('/api/games');
            const data = await response.json();

            if(!response.ok) {
                throw new Error(data.error || 'Unable to retrieve games');
            }

            setGames(data.games);
        } catch(err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        const loadData = async() => {
            await Promise.all([loadQuests(), loadGames()]);
            setLoading(false);
        };

        loadData();
    }, []);

    const handleSubmitQuest = async (questData) => {
        try{
            setError('');

            const isEditing = Boolean(editingQuest);

            const url = isEditing ? `/api/quests/${editingQuest._id}` : '/api/quests';

            const response = await fetch(url, {
                method: isEditing ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(questData),
            });

            const data = await response.json();

            if(!response.ok) {
                throw new Error(data.error || 'Unable to save quest');
            }

            setShowForm(false);
            setEditingQuest(null);

            await loadQuests();
        } catch(err){
            setError(err.message);
        }
    };

    const handleEditQuest = (quest => {
        setEditingQuest(quest);
        setShowForm(true);
    })

    const handleDeleteQuest = async (questId) => {
        if(!window.confirm('Are you sure you want to delete this quest?')) {
            return;
        }

        try{
            setError('');

            const response = await fetch(`/api/quests/${questId}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if(!response.ok) {
                throw new Error(data.error || 'Unable to delete quest.');
            }

            setQuests((previousQuests) => previousQuests.filter((quest) => quest._id !== questId));
        } catch(err) {
            setError(err.message);
        }
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingQuest(null);
    }

    if(loading) {
        return <div>Loading quests...</div>;
    }

    return (
        <div className="quests-page">
            <div className="page-header">
                <h1>My Quests</h1>

                {!showForm && !editingQuest && (
                    <button
                        type="button"
                        onClick={() => setShowForm(true)}
                    >
                        Create Quest
                    </button>
                )}
            </div>

            {error && <p className="error-message">{error}</p>}

            {(showForm || editingQuest) && (
                <QuestForm
                    onSubmit={handleSubmitQuest}
                    onCancel={handleCancel}
                    initialQuest={editingQuest}
                    games={games}
                />
            )}

            {!showForm && !editingQuest && (
                <>
                    {quests.length === 0 ? (
                        <div className="empty-state">
                            <h2>No quests yet</h2>
                            <p>
                                Create your first quest to start tracking
                                your progress!
                            </p>
                        </div>
                    ) : (
                        <div className="quests-list">
                            {quests.map((quest) => (
                                <div className="quest-card" key={quest._id}>
                                    <h2>{quest.title}</h2>

                                    <p>{quest.description}</p>

                                    <p>
                                        <strong>Game:</strong>{' '}
                                        {quest.game?.title || 'Unknown Game'}
                                    </p>

                                    <p>
                                        <strong>Category:</strong>{' '}
                                        {quest.category}
                                    </p>

                                    <p>
                                        <strong>Difficulty:</strong>{' '}
                                        {quest.difficulty}
                                    </p>

                                    <p>
                                        <strong>Status:</strong>{' '}
                                        {quest.status}
                                    </p>

                                    <p>
                                        <strong>Progress:</strong>{' '}
                                        {quest.progress}%
                                    </p>

                                    <progress
                                        value={quest.progress}
                                        max="100"
                                    />

                                    <div className="quest-actions">
                                        <button
                                            type="button"
                                            onClick={() => handleEditQuest(quest)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteQuest(quest._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Quests;