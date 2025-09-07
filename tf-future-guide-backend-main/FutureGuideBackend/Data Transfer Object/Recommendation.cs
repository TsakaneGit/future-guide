using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.ComponentModel.DataAnnotations;

public class RecommendationDto
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string Id { get; set; }

    [Required(ErrorMessage = "UserId is required.")]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string UserId { get; set; }

    [MinLength(1)]
    public List<string> RecommendedCareerIds { get; set; } = new();

    [MinLength(1)]
    public List<string> RecommendedResourceIds { get; set; } = new();

    [Required]
    [StringLength(1000)]
    public required string Reasoning { get; set; }
}
