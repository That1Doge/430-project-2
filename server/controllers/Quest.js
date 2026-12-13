const Quest = require('../models/Quest');
const Game = require('../models/Game');

const createQuest = async (req,res) => {
    try {
        const {
            title,
            description,
            category,
            difficulty,
            progress,
            status,
            game,
        } = req.body;

        if(!title || !category || !game) {
            return res.status(400).json({
                error: 'Title, category, and game are required',
            });
        }

        const existingGame = await Game.findOne({
            _id: game,
            owner: req.session.user._id,
        });

        if(!existingGame) {
            return res.status(404).json({
                error: 'Game not found in library',
            });
        }

        const questProgress = progress ?? 0;
        const isCompleted = questProgress === 100;

        const quest = new Quest({
            title,
            description,
            category,
            difficulty,
            progress: questProgress,
            status: isCompleted ? 'Completed' : (status || 'Active'),
            game,
            owner: req.session.user._id,
            completedDate: isCompleted ? new Date() : null,
        });

        await quest.save();

        return res.status(201).json({
            message: 'Quest created successfully',
            quest,
        });
    } catch (err) {
        console.error('Error creating quest: ', err);

        return res.status(500).json({
            error: 'Unable to create quest',
        });
    }
};

const getQuests = async (req, res) => {
    try {
        const quests = await Quest.find({
            owner: req.session.user._id,
        })
            .populate('game', 'title platform')
            .sort({ updatedDate: -1});

        return res.status(200).json({ quests });
    } catch (err) {
        console.error('Error retrieving quests: ', err);

        return res.status(500).json({
            error: 'Unable to retrieve quests',
        });
    }
};

const updateQuest = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            difficulty,
            progress,
            status,
            game,
        } = req.body;
        
        const quest = await Quest.findOne({
            _id: req.params.id,
            owner: req.session.user._id,
        });

        if(!quest) {
            return res.status(404).json({
                error: 'Quest not found',
            });
        }

        if (game) {
            const exisitingGame = await Game.findOne({
                _id: game,
                owner: req.session.user._id,
            });

            if(!exisitingGame) {
                return res.status(404).json({
                    error: 'Game not found in your library',
                });
            }

            quest.game = game;
        }

        if(title !== undefined) quest.title = title;
        if(description !== undefined) quest.description = description;
        if(category !== undefined) quest.category = category;
        if(difficulty !== undefined) quest.difficulty = difficulty;
        if(progress !== undefined) {
            quest.progress = progress;
        } 

        if(progress === 100) {
            quest.status = 'Completed';
            if(!quest.completedDate){
                quest.completedDate = new Date();
            }
        } else if(progress !== undefined && progress < 100) {
            quest.status = status === 'Paused' ? 'Paused' : 'Active';
            quest.completedDate = null;
        } else if(status !== undefined) {
            quest.status = status;
        }

        quest.updatedDate = new Date();

        await quest.save();

        return res.status(200).json({
            message: 'Quest updated successfully',
            quest,
        });
    } catch(err) {
        console.error('Error updating quest: ', err);
        return res.status(500).json({
            error: 'Unable to update quest',
        });
    }
};

const deleteQuest = async (req,res) => {
    try{
        const quest = await Quest.findOneAndDelete({
            _id: req.params.id,
            owner: req.session.user._id,
        });

        if(!quest) {
            return res.status(404).json({
                error: 'Quest not found',
            });
        }

        return res.status(200).json({
            message: 'Quest deleted successfully',
        });
    } catch (err) {
        console.error('Error deleting quest: ', err);

        return res.status(500).json({
            error: 'Unable to delete quest',
        });
    }
};

module.exports = {
    createQuest,
    getQuests,
    updateQuest,
    deleteQuest,
};