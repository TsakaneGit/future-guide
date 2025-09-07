using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.ComponentModel.DataAnnotations;

public class UniversityDto
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string Id { get; set; }

    [Required]
    public required string Name { get; set; }

    [Required]
    public required string Country { get; set; }

    [Url]
    public required string Website { get; set; }

    public List<string> OfferedCareers { get; set; } = new(); // Career IDs

    public required string Description { get; set; }
}
