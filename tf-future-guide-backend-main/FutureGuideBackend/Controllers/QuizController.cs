using Microsoft.AspNetCore.Mvc;
using FutureGuideBackend.Models;

namespace FutureGuideBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QuizController : ControllerBase
    {
        private readonly IQuizService _quizService;

        public QuizController(IQuizService quizService)
        {
            _quizService = quizService;
        }

        [HttpGet]
        public async Task<IActionResult> GetQuiz()
        {
            var quiz = await _quizService.GetQuizAsync();
            return quiz is null ? NotFound("Quiz not found") : Ok(quiz);
        }

        [HttpPost("submit")]
        public async Task<IActionResult> SubmitAnswers([FromBody] List<int> selectedAnswers)
        {
            if (selectedAnswers == null || !selectedAnswers.Any())
                return BadRequest("Answer list cannot be empty.");

            var result = await _quizService.EvaluateAnswersAsync(selectedAnswers);
            return Ok(new { result });
        }
    }
}
