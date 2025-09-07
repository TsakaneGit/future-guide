using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using System.Net;
using System.Text;
using System.Text.Json;
using Xunit;
using FutureGuideBackend.Models;

namespace FutureGuideBackend.Tests
{
    public class UniversitiesControllerTests : IClassFixture<WebApplicationFactory<Program>>
    {
        private readonly WebApplicationFactory<Program> _factory;

        public UniversitiesControllerTests(WebApplicationFactory<Program> factory)
        {
            _factory = factory.WithWebHostBuilder(builder =>
            {
                builder.ConfigureServices(services =>
                {
                    // Remove the existing DbContext registration
                    var descriptor = services.SingleOrDefault(
                        d => d.ServiceType == typeof(DbContextOptions<AppDbContext>));
                    if (descriptor != null)
                    {
                        services.Remove(descriptor);
                    }

                    // Add in-memory database for testing
                    services.AddDbContext<AppDbContext>(options =>
                    {
                        options.UseInMemoryDatabase("TestDb");
                    });
                });
            });
        }

        [Fact]
        public async Task GetUniversities_ReturnsOkResult()
        {
            // Arrange
            var client = _factory.CreateClient();

            // Act
            var response = await client.GetAsync("/api/universities");

            // Assert
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        }

        [Fact]
        public async Task GetUniversity_WithValidId_ReturnsOkResult()
        {
            // Arrange
            var client = _factory.CreateClient();
            var university = new University
            {
                Id = "test-id-1",
                Name = "Test University",
                Location = "Test City",
                Ranking = "Top 100",
                Website = "https://test.edu",
                APS = 30,
                Fees = "R50000",
                StemPrograms = new List<string> { "Computer Science", "Engineering" },
                StemResearch = new List<string> { "AI Research", "Robotics" }
            };

            // Add university to database
            using (var scope = _factory.Services.CreateScope())
            {
                var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                context.Universities.Add(university);
                await context.SaveChangesAsync();
            }

            // Act
            var response = await client.GetAsync($"/api/universities/{university.Id}");

            // Assert
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        }

        [Fact]
        public async Task GetUniversity_WithInvalidId_ReturnsNotFound()
        {
            // Arrange
            var client = _factory.CreateClient();

            // Act
            var response = await client.GetAsync("/api/universities/invalid-id");

            // Assert
            Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        }

        [Fact]
        public async Task CreateUniversity_WithValidData_ReturnsCreatedResult()
        {
            // Arrange
            var client = _factory.CreateClient();
            var university = new University
            {
                Name = "New University",
                Location = "New City",
                Ranking = "Top 50",
                Website = "https://new.edu",
                APS = 35,
                Fees = "R60000",
                StemPrograms = new List<string> { "Data Science", "Biotechnology" },
                StemResearch = new List<string> { "Machine Learning", "Genomics" }
            };

            var json = JsonSerializer.Serialize(university);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            // Act
            var response = await client.PostAsync("/api/universities", content);

            // Assert
            Assert.Equal(HttpStatusCode.Created, response.StatusCode);
            Assert.NotNull(response.Headers.Location);
        }

        [Fact]
        public async Task UpdateUniversity_WithValidData_ReturnsNoContent()
        {
            // Arrange
            var client = _factory.CreateClient();
            var university = new University
            {
                Id = "test-id-2",
                Name = "Original University",
                Location = "Original City",
                Ranking = "Top 200",
                Website = "https://original.edu",
                APS = 25,
                Fees = "R40000",
                StemPrograms = new List<string> { "Physics" },
                StemResearch = new List<string> { "Quantum Physics" }
            };

            // Add university to database
            using (var scope = _factory.Services.CreateScope())
            {
                var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                context.Universities.Add(university);
                await context.SaveChangesAsync();
            }

            // Update university data
            university.Name = "Updated University";
            university.Location = "Updated City";

            var json = JsonSerializer.Serialize(university);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            // Act
            var response = await client.PutAsync($"/api/universities/{university.Id}", content);

            // Assert
            Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        }

        [Fact]
        public async Task UpdateUniversity_WithInvalidId_ReturnsBadRequest()
        {
            // Arrange
            var client = _factory.CreateClient();
            var university = new University
            {
                Id = "test-id-3",
                Name = "Test University",
                Location = "Test City"
            };

            var json = JsonSerializer.Serialize(university);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            // Act
            var response = await client.PutAsync("/api/universities/different-id", content);

            // Assert
            Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        }

        [Fact]
        public async Task DeleteUniversity_WithValidId_ReturnsNoContent()
        {
            // Arrange
            var client = _factory.CreateClient();
            var university = new University
            {
                Id = "test-id-4",
                Name = "University to Delete",
                Location = "Delete City",
                Ranking = "Top 300",
                Website = "https://delete.edu",
                APS = 20,
                Fees = "R30000",
                StemPrograms = new List<string> { "Chemistry" },
                StemResearch = new List<string> { "Organic Chemistry" }
            };

            // Add university to database
            using (var scope = _factory.Services.CreateScope())
            {
                var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                context.Universities.Add(university);
                await context.SaveChangesAsync();
            }

            // Act
            var response = await client.DeleteAsync($"/api/universities/{university.Id}");

            // Assert
            Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        }

        [Fact]
        public async Task DeleteUniversity_WithInvalidId_ReturnsNotFound()
        {
            // Arrange
            var client = _factory.CreateClient();

            // Act
            var response = await client.DeleteAsync("/api/universities/invalid-id");

            // Assert
            Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        }

        [Fact]
        public async Task UniversitiesController_CRUDOperations_WorkCorrectly()
        {
            // Arrange
            var client = _factory.CreateClient();
            var university = new University
            {
                Name = "Integration Test University",
                Location = "Integration City",
                Ranking = "Top 150",
                Website = "https://integration.edu",
                APS = 28,
                Fees = "R45000",
                StemPrograms = new List<string> { "Mathematics", "Statistics" },
                StemResearch = new List<string> { "Applied Mathematics", "Statistical Analysis" }
            };

            // 1. Create university
            var createJson = JsonSerializer.Serialize(university);
            var createContent = new StringContent(createJson, Encoding.UTF8, "application/json");
            var createResponse = await client.PostAsync("/api/universities", createContent);
            Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

            // Get the created university ID from the response
            var createdUniversity = JsonSerializer.Deserialize<University>(
                await createResponse.Content.ReadAsStringAsync(),
                new JsonSerializerOptions { PropertyNameCaseInsensitive = true });

            // 2. Get the created university
            var getResponse = await client.GetAsync($"/api/universities/{createdUniversity.Id}");
            Assert.Equal(HttpStatusCode.OK, getResponse.StatusCode);

            // 3. Update the university
            createdUniversity.Name = "Updated Integration University";
            var updateJson = JsonSerializer.Serialize(createdUniversity);
            var updateContent = new StringContent(updateJson, Encoding.UTF8, "application/json");
            var updateResponse = await client.PutAsync($"/api/universities/{createdUniversity.Id}", updateContent);
            Assert.Equal(HttpStatusCode.NoContent, updateResponse.StatusCode);

            // 4. Verify the update
            var getUpdatedResponse = await client.GetAsync($"/api/universities/{createdUniversity.Id}");
            Assert.Equal(HttpStatusCode.OK, getUpdatedResponse.StatusCode);

            // 5. Delete the university
            var deleteResponse = await client.DeleteAsync($"/api/universities/{createdUniversity.Id}");
            Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);

            // 6. Verify deletion
            var getDeletedResponse = await client.GetAsync($"/api/universities/{createdUniversity.Id}");
            Assert.Equal(HttpStatusCode.NotFound, getDeletedResponse.StatusCode);
        }
    }
} 