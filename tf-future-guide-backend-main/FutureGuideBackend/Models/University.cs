using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace FutureGuideBackend.Models
{
    public class University
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        [BsonElement("name")]
        [Required]
        [MaxLength(200)]
        public string Name { get; set; } = string.Empty;

        [BsonElement("location")]
        [Required]
        [MaxLength(150)]
        public string Location { get; set; } = string.Empty;

        [BsonElement("ranking")]
        [MaxLength(100)]
        public string Ranking { get; set; } = string.Empty;

        [BsonElement("stem_programs")]
        public List<string> StemPrograms { get; set; } = new();

        [BsonElement("stem_research")]
        public List<string> StemResearch { get; set; } = new();

        [BsonElement("website")]
        [Url]
        [MaxLength(500)]
        public string Website { get; set; } = string.Empty;

        [BsonElement("aps")]
        [Range(0, 100)]
        public int APS { get; set; }

        [BsonElement("fees")]
        [MaxLength(100)]
        public string Fees { get; set; } = string.Empty;
    }
}
