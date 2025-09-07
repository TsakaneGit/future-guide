using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.ComponentModel.DataAnnotations;

public class QuizResultDto
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string Id { get; set; }

    [Required(ErrorMessage = "UserId is required.")]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string UserId { get; set; }

    [Required(ErrorMessage = "Scores by category are required.")]
    public Dictionary<string, int> ScoresByCategory { get; set; } = new();  // e.g., {"Tech": 80, "Health": 70}

    public List<string> SuggestedCareerIds { get; set; } = new(); 

    public DateTime DateTaken { get; set; } = DateTime.UtcNow;
}
