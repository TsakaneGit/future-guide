

using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.ComponentModel.DataAnnotations;

public class ResourceDto
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string Id { get; set; }

    [Required]
    public required string Title { get; set; }

    [Required]
    public required string Type { get; set; }  // e.g., video, article, course

    [Required]
    [Url]
    public required string Url { get; set; }


    [MaxLength(500)]
    public required string Description { get; set; }

    [Required]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string CareerId { get; set; }  // Link to related career (optional)
}
