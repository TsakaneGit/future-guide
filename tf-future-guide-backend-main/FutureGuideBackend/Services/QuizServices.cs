using MongoDB.Driver;
using FutureGuideBackend.Models;
using YourNamespace.models;

public class QuizService : IQuizService
{
    private readonly IMongoCollection<Quiz> _quizCollection;

    public QuizService(IMongoDatabase database)
    {
        // Pull collection name from .env
        var collectionName = Environment.GetEnvironmentVariable("MONGO_COLLECTION_QUIZZES") ?? "quizzes";
        _quizCollection = database.GetCollection<Quiz>(collectionName);
    }

    public async Task<Quiz?> GetQuizAsync()
    {
        return await _quizCollection.Find(_ => true).FirstOrDefaultAsync();
    }

    public async Task<string> EvaluateAnswersAsync(List<int> selectedOptions)
    {
        var quiz = await GetQuizAsync();
        if (quiz == null) return "Quiz not found.";

        var scoreMap = new Dictionary<string, int>();

        for (int i = 0; i < selectedOptions.Count && i < quiz.Questions.Count; i++)
        {
            var question = quiz.Questions[i];
            int selectedIndex = selectedOptions[i];

            if (selectedIndex < 0 || selectedIndex >= question.Options.Count) continue;

            var selectedScores = question.Options[selectedIndex].Scores;

            foreach (var score in selectedScores)
            {
                if (!scoreMap.ContainsKey(score.Key))
                    scoreMap[score.Key] = 0;

                scoreMap[score.Key] += score.Value;
            }
        }

        var topField = scoreMap.OrderByDescending(kv => kv.Value).FirstOrDefault().Key;
        var result = quiz.Results.FirstOrDefault(r => r.Field.Contains(topField, StringComparison.OrdinalIgnoreCase));

        return result?.Description ?? "No matching result found.";
    }
}
