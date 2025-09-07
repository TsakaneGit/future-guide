using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace YourNamespace.models
{
    public class Quiz
    {
        [Required]
        [JsonPropertyName("questions")]
        public required List<Question> Questions { get; set; }

        [Required]
        [JsonPropertyName("results")]
        public required List<Result> Results { get; set; }
    }
    public class Question
    {
        [Required]
        [JsonPropertyName("id")]
        public int Id { get; set; }

        [Required]
        [JsonPropertyName("question")]
        public required string QuestionText { get; set; }

        [Required]
        [JsonPropertyName("options")]
        public required List<Option> Options { get; set; }
    }
    public class Option
    {

        [Required]
        [MaxLength(200)]
        [JsonPropertyName("text")]
        public required string Text { get; set; }

        [Required]
        [JsonPropertyName("score")]
        public required Dictionary<string, int> Scores { get; set; }
    }
    public class Result
    {
        [Required]
        [MaxLength(100)]
        [JsonPropertyName("field")]
        public required string Field { get; set; }

        [Required]
        [MaxLength(500)]
        [JsonPropertyName("description")]
        public required string Description { get; set; }
        [JsonPropertyName("careers")]
        public required List<int> Careers { get; set; }

    }
}