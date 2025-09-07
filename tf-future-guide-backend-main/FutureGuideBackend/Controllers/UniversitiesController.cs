

using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FutureGuideBackend.Models;

[ApiController]
[Route("api/[controller]")]
public class UniversitiesController : ControllerBase
{
    private readonly AppDbContext _context;

    public UniversitiesController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/universities
    [HttpGet]
    public async Task<ActionResult<IEnumerable<University>>> GetUniversities()
    {
        return await _context.Universities.ToListAsync();
    }

    // GET: api/universities/5
    [HttpGet("{id}")]
    public async Task<ActionResult<University>> GetUniversity(string id)
    {
        var university = await _context.Universities.FindAsync(id);

        if (university == null)
        {
            return NotFound();
        }

        return university;
    }

    // POST: api/universities
    [HttpPost]
    public async Task<ActionResult<University>> CreateUniversity(University university)
    {
        _context.Universities.Add(university);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetUniversity), new { id = university.Id }, university);
    }

    // PUT: api/universities/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateUniversity(string id, University university)
    {
        if (id != university.Id)
        {
            return BadRequest();
        }

        _context.Entry(university).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!UniversityExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // DELETE: api/universities/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteUniversity(string id)
    {
        var university = await _context.Universities.FindAsync(id);
        if (university == null)
        {
            return NotFound();
        }

        _context.Universities.Remove(university);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool UniversityExists(string id)
    {
        return _context.Universities.Any(e => e.Id == id);
    }
} 