
using Microsoft.AspNetCore.Mvc;

namespace FutureGuideBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CareersController : ControllerBase
    {
        private readonly ICareerService _careerService;

        public CareersController(ICareerService careerService)
        {
            _careerService = careerService;
        }

      
        [HttpGet]
        public async Task<ActionResult<List<Career>>> GetAll()
        {
            var careers = await _careerService.GetAllAsync();
            return Ok(careers);
        }

      
        [HttpGet("{id}")]
        public async Task<ActionResult<Career>> GetById(string id)
        {
            var career = await _careerService.GetByIdAsync(id);
            if (career == null) return NotFound();
            return Ok(career);
        }

      
        [HttpPost]
        public async Task<ActionResult<Career>> Create(Career newCareer)
        {
            await _careerService.AddAsync(newCareer);
            return CreatedAtAction(nameof(GetById), new { id = newCareer.Id }, newCareer);
        }

       
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(string id, Career updatedCareer)
        {
            var existing = await _careerService.GetByIdAsync(id);
            if (existing == null) return NotFound();

            updatedCareer.Id = existing.Id; 
            await _careerService.UpdateAsync(id, updatedCareer);
            return NoContent();
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            var career = await _careerService.GetByIdAsync(id);
            if (career == null) return NotFound();

            await _careerService.DeleteAsync(id);
            return NoContent();
        }
    }
}
