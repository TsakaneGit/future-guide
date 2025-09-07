using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System;
using System.ComponentModel.DataAnnotations;

namespace FutureGuideBackend.Models
{
    public class Resource
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public required string Id { get; set; }

        [BsonElement("title")]
        [Required]
        [MaxLength(150)]
        public required string Title { get; set; }

        [BsonElement("category")]
        [Required]
        [MaxLength(100)]
        public required string Category { get; set; }

        [BsonElement("costRange")]
        [Required]
        [MaxLength(50)]
        public required string CostRange { get; set; }

        [BsonElement("language")]
        [MaxLength(50)]
        public string Language { get; set; } = string.Empty;

        [BsonElement("level")]
        [MaxLength(50)]
        public string Level { get; set; } = string.Empty;

        [BsonElement("isSARelevant")]
        public bool IsSARelevant { get; set; }

        [BsonElement("description")]
        [Required]
        [MaxLength(500)]
        public required string Description { get; set; }

        [BsonElement("dateAdded")]
        public DateTime DateAdded { get; set; } = DateTime.UtcNow;
    }
}