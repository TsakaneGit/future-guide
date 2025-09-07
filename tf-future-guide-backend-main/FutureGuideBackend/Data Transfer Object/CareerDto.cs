using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.ComponentModel.DataAnnotations;

public class CareerDto
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string Id { get; set; }

    [Required(ErrorMessage = "Title is required.")]
    [MaxLength(150)]
    public required string Title { get; set; }

    [MaxLength(100)]
    public required string Field { get; set; }

    [Required(ErrorMessage = "Description is required.")]
    [MaxLength(1000, ErrorMessage = "Description cannot exceed 1000 characters.")]
    public required string Description { get; set; }

    public List<string> RequiredSkills { get; set; } = new();

    [BsonElement("relatedResourceIds")]
    public List<string> RelatedResourceIds { get; set; } = new(); // MongoDB ObjectIds as strings
}
