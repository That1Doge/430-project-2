import React, { useEffect, useState } from 'react';

const QuestForm = ({ onSubmit, onCancel, initialQuest = null, games = [] }) => {
    const [title, setTitle] = useState(initialQuest?.title || '');
    const [description, setDescription] = useState(initialQuest?.description || '');
    const [category, setCategory] = useState(initialQuest?.category || '');
    const [difficulty, setDifficulty] = useState(initialQuest?.difficulty || '');
    const [game, setGame] = useState(initialQuest?.game || '');
    const [progress, setProgress] = useState(initialQuest?.progress || '');
    const [status, setStatus] = useState(initialQuest?.status || '');

    useEffect(() => {
        if (initialQuest) {
            setTitle(initialQuest.title || '');
            setDescription(initialQuest.description || '');
            setCategory(initialQuest.category || '');
            setDifficulty(initialQuest.difficulty || '');
            setGame(initialQuest.game?._id || initialQuest.game || '');
            setProgress(initialQuest.progress ?? 0);
            setStatus(initialQuest.status || 'Active');
        }
    }, [initialQuest]);

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            title,
            description,
            category,
            difficulty,
            game,
            progress: Number(progress),
            status,
        });
    };

    return (
        <form className='quest-form' onSubmit={handleSubmit}>
            <h2>{initialQuest ? 'Edit Quest' : 'Create Quest'}</h2>

            <label>
                Quest Title
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength='100'
                    required
                />
            </label>

            <label>
                Description
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength='500'
                />
            </label>

            <label>
                Category
                <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />
            </label>

            <label>
                Difficulty
                <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
            </label>

            <label>
                Associated Game
                <select
                    value={game}
                    onChange={(e) => setGame(e.target.value)}
                    required
                >
                    <option value="">Select a game</option>

                    {games.map((gameItem) => (
                        <option key={gameItem._id} value={gameItem._id}>
                            {gameItem.title}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Progress ({progress}%)
                <input
                    type='range'
                    min='0'
                    max='100'
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                />
            </label>

            <label>
                Status
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    disabled={Number(progress) === 100}
                >
                    <option value="Active">Active</option>
                    <option value="Paused">Paused</option>
                </select>
            </label>

            <div className='form-actions'>
                <button type='submit'>
                    {initialQuest ? 'Save Changes' : 'Create Quest'}
                </button>

                <button type='button' onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default QuestForm;