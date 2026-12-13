const Account = require('../controllers/Account.js');
const middleware = require('../middleware');
const Game = require('../controllers/Game');
const Quest = require('../controllers/Quest');

const router = (app) => {
  app.post('/api/signup', middleware.requiresLogout, Account.signup);
  
  app.post('/api/login', middleware.requiresLogout, Account.login);
  
  app.post('/api/logout', middleware.requiresLoginAPI, Account.logout);

  app.get('/api/account', middleware.requiresLoginAPI, (req, res) => {
    res.json({
      user: req.session.user,
    });
  });

  app.post('/api/games', middleware.requiresLoginAPI, Game.createGame);
  app.get('/api/games', middleware.requiresLoginAPI, Game.getGames);

  app.put('/api/games/:id', middleware.requiresLoginAPI, Game.updateGame);
  app.delete('/api/games/:id', middleware.requiresLoginAPI, Game.deleteGame);

  app.post('/api/quests', middleware.requiresLoginAPI, Quest.createQuest);
  app.get('/api/quests', middleware.requiresLoginAPI, Quest.getQuests);
  app.put('/api/quests/:id', middleware.requiresLoginAPI, Quest.updateQuest);
  app.delete('/api/quests/:id', middleware.requiresLoginAPI, Quest.deleteQuest);

};

module.exports = router;