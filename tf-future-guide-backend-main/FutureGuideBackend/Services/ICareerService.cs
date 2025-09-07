public interface ICareerService
{
    Task<List<Career>> GetAllAsync();
    Task<Career?> GetByIdAsync(string id);
    Task<Career> CreateAsync(Career career);
    Task<bool> UpdateAsync(string id, Career updatedCareer);
    Task<bool> DeleteAsync(string id);
    
}
