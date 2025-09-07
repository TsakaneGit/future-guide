using FutureGuideBackend.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace FutureGuideBackend.Services
{
    public interface IResourceService
    {
        Task<List<Resource>> GetAllAsync();
        Task<Resource?> GetByIdAsync(string id);
        Task CreateAsync(Resource resource);
        Task UpdateAsync(string id, Resource resource);
        Task DeleteAsync(string id);
    }
}
