using Microsoft.AspNetCore.Mvc;
using FutureGuideBackend.Models;
using FutureGuideBackend.Services;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace FutureGuideBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ResourceController : ControllerBase
    {
        private readonly IResourceService _resourceService;

        public ResourceController(IResourceService resourceService)
        {
            _resourceService = resourceService;
        }

        [HttpGet]
        public async Task<ActionResult<List<Resource>>> GetAllResources()
        {
            var resources = await _resourceService.GetAllAsync();
            return Ok(resources);
        }

        [HttpGet("{id:length(24)}", Name = "GetResourceById")]
        public async Task<ActionResult<Resource>> GetResourceById(string id)
        {
            var resource = await _resourceService.GetByIdAsync(id);

            if (resource == null)
            {
                return NotFound();
            }

            return Ok(resource);
        }

        [HttpPost]
        public async Task<ActionResult<Resource>> CreateResource(Resource newResource)
        {
            await _resourceService.CreateAsync(newResource);

            return CreatedAtRoute("GetResourceById", new { id = newResource.Id }, newResource);
        }

        [HttpPut("{id:length(24)}")]
        public async Task<IActionResult> UpdateResource(string id, Resource updatedResource)
        {
            var existing = await _resourceService.GetByIdAsync(id);

            if (existing == null)
            {
                return NotFound();
            }

            updatedResource.Id = existing.Id;

            await _resourceService.UpdateAsync(id, updatedResource);

            return NoContent();
        }

        [HttpDelete("{id:length(24)}")]
        public async Task<IActionResult> DeleteResource(string id)
        {
            var resource = await _resourceService.GetByIdAsync(id);

            if (resource == null)
            {
                return NotFound();
            }

            await _resourceService.DeleteAsync(id);

            return NoContent();
        }
    }
}
