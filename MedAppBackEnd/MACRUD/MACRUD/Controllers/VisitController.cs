using MACRUD.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[Route("api/[controller]")]
[ApiController]
public class VisitController : ControllerBase
{
    private readonly MADBContext mADBContext;

    public VisitController(MADBContext context)
    {
        mADBContext = context;
    }

    [Authorize(Roles = "Doctor")]
    [HttpGet]
    public IActionResult GetVisits([FromQuery] Guid patientId)
    {
        var visits = mADBContext.Visits
            .Include(v => v.Patient)
            .Where(v => v.patientId == patientId)
            .ToList();

        if (!visits.Any())
            return NotFound("No visits found for this patient.");

        return Ok(visits);
    }

    [Authorize(Roles = "Doctor")]
    [HttpPost]
    public IActionResult AddVisit([FromBody] Visit visit)
    {
        var patient = mADBContext.Patients.FirstOrDefault(p => p.Id == visit.patientId);
        if (patient == null)
            return NotFound("Patient not found.");

        visit.Patient = patient;
        mADBContext.Visits.Add(visit);

        try
        {
            mADBContext.SaveChanges();
        }
        catch
        {
            return StatusCode(500, "Error saving visit.");
        }

        return CreatedAtAction(nameof(GetVisits), new { patientId = visit.patientId }, visit);
    }

    [Authorize(Roles = "Doctor")]
    [HttpDelete]
    public IActionResult DeleteVisit(Guid id)
    {
        var visit = mADBContext.Visits.Find(id);
        if (visit == null)
            return NotFound("Visit not found.");

        mADBContext.Visits.Remove(visit);
        mADBContext.SaveChanges();

        return NoContent();
    }
}

