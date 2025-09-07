using FutureGuideBackend.Models;
using YourNamespace.models;

public interface IQuizService
{
    Task<Quiz?> GetQuizAsync();
    Task<string> EvaluateAnswersAsync(List<int> selectedOptions);
}
