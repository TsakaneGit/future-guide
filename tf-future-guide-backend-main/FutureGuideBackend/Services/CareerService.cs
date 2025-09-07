using MongoDB.Driver;
using Microsoft.Extensions.Options;

namespace FutureGuideBackend.Services
{
    public class CareerService : ICareerService
    {
        private readonly IMongoCollection<Career> _careersCollection;

        public CareerService(IMongoDatabase database)
        {
            _careersCollection = database.GetCollection<Career>("Careers");
        }

        public async Task<List<Career>> GetAllAsync()
        {
            return await _careersCollection.Find(_ => true).ToListAsync();
        }

        public async Task<Career?> GetByIdAsync(string id)
        {
            if (!int.TryParse(id, out int intId))
            {
                return null;
            }
            return await _careersCollection.Find(c => c.Id == intId).FirstOrDefaultAsync();
        }

        public async Task<Career> CreateAsync(Career career)
        {
            await _careersCollection.InsertOneAsync(career);
            return career;
        }

        public async Task<bool> UpdateAsync(string id, Career updatedCareer)
        {
            if (!int.TryParse(id, out int intId))
            {
                return false;
            }
            var result = await _careersCollection.ReplaceOneAsync(c => c.Id == intId, updatedCareer);
            return result.IsAcknowledged && result.ModifiedCount > 0;
        }

        public async Task<bool> DeleteAsync(string id)
        {
            if (!int.TryParse(id, out int intId))
            {
                return false;
            }
            var result = await _careersCollection.DeleteOneAsync(c => c.Id == intId);
            return result.DeletedCount > 0;
        }

        
    }

}
