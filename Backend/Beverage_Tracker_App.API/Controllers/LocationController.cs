using Beverage_Tracker_App.Model.Entities;
using Beverage_Tracker_App.Model.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace Beverage_Tracker_App.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LocationController : ControllerBase
{
    protected LocationRepository Repository { get; }
    public LocationController(LocationRepository repository)
    {
        Repository = repository;
    }

    [HttpGet("{id}")]
    public ActionResult<Location> GetLocation([FromRoute] int id)
    {
        Location location = Repository.GetLocationById(id);
        if (location == null)
        {
            return NotFound();
        }
        return Ok(location);
    }

    [HttpGet]
    public ActionResult<IEnumerable<Location>> GetLocations()
    {
        return Ok(Repository.GetLocations());
    }

    [HttpPost]
    public ActionResult Post([FromBody] Location location)
    {
        if (location == null)
        {
            return BadRequest("Location info not correct");
        }
        bool status = Repository.InsertLocation(location);
        if (status)
        {
            return Ok();
        }
        return BadRequest();
    }

    [HttpPut]
    public ActionResult UpdateLocation([FromBody] Location location)
    {
        if (location == null)
        {
            return BadRequest("Location info not correct");
        }
        Location existingLocation = Repository.GetLocationById(location.LocationId);
        if (existingLocation == null)
        {
            return NotFound($"Location with id {location.LocationId} not found");
        }
        bool status = Repository.UpdateLocation(location);
        if (status)
        {
            return Ok();
        }
        return BadRequest("Something went wrong");
    }

    [HttpDelete("{id}")]
    public ActionResult DeleteLocation([FromRoute] int id)
    {
        Location existingLocation = Repository.GetLocationById(id);
        if (existingLocation == null)
        {
            return NotFound($"Location with id {id} not found");
        }
        bool status = Repository.DeleteLocation(id);
        if (status)
        {
            return NoContent();
        }
        return BadRequest($"Unable to delete location with id {id}");
    }
}
