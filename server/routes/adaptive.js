router.get('/content/:userId', async (req, res) => {
    try {
      const userId = req.params.userId;
      
      // Поиск в PostgreSQL
      const userProgress = await UserProgress.findOne({
        where: { userId: userId }
      });
  
      if (!userProgress) {
        return res.status(404).json({ message: 'Пользователь не найден' });
      }
  
      // Алгоритм адаптации (как раньше)
      const difficulty = calculateDifficulty(userProgress.lessons);
      const content = getContentByDifficulty(difficulty);
  
  
      res.json({ content, difficulty });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
  router.post('/progress/:userId', async (req, res) => {
    try {
      const { userId } = req.params;
      const { lessonId, score, timeSpent } = req.body;
  
      // Обновление или создание записи
      let progress = await UserProgress.findOne({ where: { userId } });
  
  
      if (!progress) {
        progress = await UserProgress.create({
          userId: userId,
          lessons: []
        });
      }
  
      // Добавляем новый урок в массив
      progress.lessons.push({ lessonId, score, timeSpent });
      await progress.save();
  
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });