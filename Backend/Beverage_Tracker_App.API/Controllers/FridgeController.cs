using Beverage_Tracker_App.Model.Entities;
using Beverage_Tracker_App.Model.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace Beverage_Tracker_App.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FridgeController : ControllerBase
{
    protected FridgeRepository Repository { get; }
    public FridgeController(FridgeRepository repository)
    {
        Repository = repository;
    }

    [HttpGet("{id}")]
    public ActionResult<Fridge> GetFridge([FromRoute] int id)
    {
        Fridge fridge = Repository.GetFridgeById(id);
        if (fridge == null)
        {
            return NotFound();
        }
        return Ok(fridge);
    }

    [HttpGet]
    public ActionResult<IEnumerable<Fridge>> GetFridges()
    {
        return Ok(Repository.GetFridges());
    }

    [HttpPost]
    public ActionResult Post([FromBody] Fridge fridge)
    {
        if (fridge == null)
        {
            return BadRequest("Fridge info not correct");
        }
        bool status = Repository.InsertFridge(fridge);
        if (status)
        {
            return Ok();
        }
        return BadRequest();
    }

    [HttpPut]
    public ActionResult UpdateFridge([FromBody] Fridge fridge)
    {
        if (fridge == null)
        {
            return BadRequest("Fridge info not correct");
        }
        Fridge existingFridge = Repository.GetFridgeById(fridge.FridgeId);
        if (existingFridge == null)
        {
            return NotFound($"Fridge with id {fridge.FridgeId} not found");
        }
        bool status = Repository.UpdateFridge(fridge);
        if (status)
        {
            return Ok();
        }
        return BadRequest("Something went wrong");
    }

    [HttpDelete("{id}")]
    public ActionResult DeleteFridge([FromRoute] int id)
    {
        Fridge existingFridge = Repository.GetFridgeById(id);
        if (existingFridge == null)
        {
            return NotFound($"Fridge with id {id} not found");
        }
        bool status = Repository.DeleteFridge(id);
        if (status)
        {
            return NoContent();
        }
        return BadRequest($"Unable to delete fridge with id {id}");
    }
}
