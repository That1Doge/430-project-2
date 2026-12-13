import React, { useEffect, useState } from 'react';
import GameForm from './GameForm';
import '../styles/games.css';

const Games = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingGame, setEditingGame] = useState(null);

    const loadGames = async () => {
        try {
            const response = await fetch('/api/games');
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Unable to load games.');
            }

            setGames(data.games);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadGames();
    }, []);

    const handleAddGame = async (gameData) => {
        try {
            const response = await fetch('/api/games', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(gameData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error('unable to add game.');
            }

            setGames((previousGames) => [data.game, ...previousGames]);
            setShowForm(false);
            setError('');

        } catch (err) {
            setError(err.message);
        }
    }

    const handleEditGame = async (gameData) => {
        try {
            const response = await fetch(`/api/games/${editingGame._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(gameData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Unable to update game.');
            }

            setGames((previousGames) =>
                previousGames.map((game) =>
                    game._id === editingGame._id ? data.game : game
                )
            );

            setEditingGame(null);
            setError('');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteGame = async (gameId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this game?'
        );

        if(!confirmed){
            return;
        }

        try{
            const response = await fetch(`/api/games/${gameId}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if(!response.ok) {
                throw new Error(data.error || 'Unable to delete game.');
            }

            setGames((previousGames) => previousGames.filter((game) => game._id !== gameId));

            setError('');
        } catch(err) {
            setError(err.message);
        }
    }

    if (loading) {
        return <p>Loading your games...</p>;
    }

    return (
        <section className="games-page">
            <div className="games-header">
                <div>
                    <h2>My Games</h2>
                    <p>Manage your personal game library.</p>
                </div>

                <button type="button" onClick={() => setShowForm(true)}>
                    + Add Game
                </button>
            </div>

            {error && <p role='alert'>{error}</p>}

            {(showForm || editingGame) && (
                <GameForm
                    initialGame={editingGame}
                    onSubmit={editingGame ? handleEditGame : handleAddGame}
                    onCancel={() => {
                        setShowForm(false)
                        setEditingGame(null);
                    }}
                />
            )}


            {games.length === 0 ? (
                <div className="games-empty">
                    <h3>Your library is empty</h3>
                    <p>Add your first game to start building your collection.</p>
                </div>
            ) : (
                <div className="games-list">
                    {games.map((game) => (
                        <article className="game-card" key={game._id}>
                            <h3>{game.title}</h3>
                            <p>{game.platform} · {game.genre}</p>
                            <p>Status: {game.status}</p>

                            {game.description && (
                                <p>{game.description}</p>
                            )}

                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false);
                                    setEditingGame(game);
                                }}
                            >Edit
                            </button>

                            <button
                                type='button'
                                onClick={() => handleDeleteGame(game._id)}
                            >
                                Delete
                            </button>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
};

export default Games;
