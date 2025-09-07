using FutureGuideBackend.Models;
using MongoDB.Driver;

namespace FutureGuideBackend.Seed
{
    public class DatabaseSeeder
    {
        private readonly IMongoCollection<Career> _careerCollection;
        private readonly IMongoCollection<University> _universityCollection;
        private readonly IMongoCollection<Resource> _resourceCollection;

        public DatabaseSeeder(MongoDBSettings settings, IMongoClient client)
        {
            if (settings == null || string.IsNullOrWhiteSpace(settings.DatabaseName))
                throw new ArgumentException("MongoDB database name is missing or invalid.");

            var database = client.GetDatabase(settings.DatabaseName);

            _careerCollection = database.GetCollection<Career>("Careers");
            _universityCollection = database.GetCollection<University>("Universities");
            _resourceCollection = database.GetCollection<Resource>("Resources");
        }

        public async Task SeedAsync()
        {
            await SeedCareersAsync();
            await SeedUniversitiesAsync();
            await SeedResourcesAsync();
        }

        private async Task SeedCareersAsync()
        {
            if (!await _careerCollection.Find(_ => true).AnyAsync())
            {
                var careers = new List<Career>
                {
                    new Career
                    {
                        Title = "Software Developer",
                        Field = "Information Technology",
                        Description = "Designs and develops software applications and systems.",
                        Skills = new List<string> { "Python", "JavaScript", "Problem Solving" },
                        AverageSalary = "R350,000 - R700,000",
                        Education = new List<string> { "Diploma in IT", "BSc Computer Science" },
                        JobGrowth = "40% (2020-2025)",
                        Companies = new List<string> { "Amazon Web Services SA", "JUMO" }
                    }
                };

                await _careerCollection.InsertManyAsync(careers);
            }
        }

        private async Task SeedUniversitiesAsync()
        {
            if (!await _universityCollection.Find(_ => true).AnyAsync())
            {
                var university = new University
                {
                    Name = "University of Cape Town",
                    Location = "Western Cape",
                    Ranking = "#1 in Africa (QS 2023)",
                    StemPrograms = new List<string> { "BSc Computer Science", "BEng Electrical Engineering" },
                    StemResearch = new List<string> { "AI Research Group", "Astrophysics and Cosmology Unit" },
                    Website = "https://www.uct.ac.za",
                    APS = 42,
                    Fees = "R60,000 - R90,000/year"
                };

                await _universityCollection.InsertOneAsync(university);
            }
        }

        private async Task SeedResourcesAsync()
        {
            if (!await _resourceCollection.Find(_ => true).AnyAsync())
            {
                var resource = new Resource
                {
                    Id = "R100",
                    Title = "HyperionDev",
                    Category = "Software Engineering, Data Science, Web Dev",
                    CostRange = "R25,000 - R60,000",
                    Language = "English",
                    Level = "Beginner to Intermediate",
                    IsSARelevant = true,
                    Description = "SA-based coding bootcamp with full-time/part-time options.",
                    DateAdded = DateTime.UtcNow
                };

                await _resourceCollection.InsertOneAsync(resource);
            }
        }
    }
}
