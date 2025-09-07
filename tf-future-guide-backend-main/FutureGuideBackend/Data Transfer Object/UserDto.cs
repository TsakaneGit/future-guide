using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.ComponentModel.DataAnnotations;

public class UserDto
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public required string Id { get; set; }

    [Required(ErrorMessage = "Full name is required.")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Full name must be between 2 and 100 characters.")]
    public required string FullName { get; set; }

    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Invalid email address.")]
    public required string Email { get; set; }

    public List<string> Interests { get; set; } = new();

    [Required(ErrorMessage = "Education level is required.")]
    [StringLength(100, ErrorMessage = "Education level must not exceed 100 characters.")]
    public required string EducationLevel { get; set; }  // e.g., "Grade 12", "University"

    [Required(ErrorMessage = "Preferred career field is required.")]
    [StringLength(100, ErrorMessage = "Preferred career field must not exceed 100 characters.")]
    public required string PreferredCareerField { get; set; }  // e.g., "Technology", "Health"
}
