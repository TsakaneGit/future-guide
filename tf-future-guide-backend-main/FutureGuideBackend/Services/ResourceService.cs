using FutureGuideBackend.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace FutureGuideBackend.Services
{
    public class ResourceService : IResourceService
    {
        private readonly IMongoCollection<Resource> _resources;

        public ResourceService(IOptions<DatabaseSettings> settings)
        {
            var client = new MongoClient(settings.Value.ConnectionString);
            var database = client.GetDatabase(settings.Value.DatabaseName);
            _resources = database.GetCollection<Resource>("Resources");
        }

        public async Task<List<Resource>> GetAllAsync() =>
            await _resources.Find(_ => true).ToListAsync();

        public async Task<Resource?> GetByIdAsync(string id) =>
            await _resources.Find(r => r.Id == id).FirstOrDefaultAsync();

        public async Task CreateAsync(Resource resource) =>
            await _resources.InsertOneAsync(resource);

        public async Task UpdateAsync(string id, Resource resource) =>
            await _resources.ReplaceOneAsync(r => r.Id == id, resource);

        public async Task DeleteAsync(string id) =>
            await _resources.DeleteOneAsync(r => r.Id == id);
    }
}
