using Beverage_Tracker_App.Model.Entities;
using Beverage_Tracker_App.Model.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace Beverage_Tracker_App.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BeveragesController : ControllerBase
{
    protected BeveragesRepository Repository { get; }
    public BeveragesController(BeveragesRepository repository)
    {
        Repository = repository;
    }

    [HttpGet("{id}")]
    public ActionResult<Beverages> GetBeverage([FromRoute] int id)
    {
        Beverages beverage = Repository.GetBeverageById(id);
        if (beverage == null)
        {
            return NotFound();
        }
        return Ok(beverage);
    }

    [HttpGet]
    public ActionResult<IEnumerable<Beverages>> GetBeverages()
    {
        return Ok(Repository.GetBeverages());
    }

    [HttpPost]
    public ActionResult Post([FromBody] Beverages beverage)
    {
        if (beverage == null)
        {
            return BadRequest("Beverage info not correct");
        }
        bool status = Repository.InsertBeverage(beverage);
        if (status)
        {
            return Ok();
        }
        return BadRequest();
    }

    [HttpPut]
    public ActionResult UpdateBeverage([FromBody] Beverages beverage)
    {
        if (beverage == null)
        {
            return BadRequest("Beverage info not correct");
        }
        Beverages existingBeverage = Repository.GetBeverageById(beverage.BeverageId);
        if (existingBeverage == null)
        {
            return NotFound($"Beverage with id {beverage.BeverageId} not found");
        }
        bool status = Repository.UpdateBeverage(beverage);
        if (status)
        {
            return Ok();
        }
        return BadRequest("Something went wrong");
    }

    [HttpDelete("{id}")]
    public ActionResult DeleteBeverage([FromRoute] int id)
    {
        Beverages existingBeverage = Repository.GetBeverageById(id);
        if (existingBeverage == null)
        {
            return NotFound($"Beverage with id {id} not found");
        }
        bool status = Repository.DeleteBeverage(id);
        if (status)
        {
            return NoContent();
        }
        return BadRequest($"Unable to delete beverage with id {id}");
    }
}
