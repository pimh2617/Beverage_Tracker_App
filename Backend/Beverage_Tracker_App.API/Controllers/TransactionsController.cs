using Beverage_Tracker_App.Model.Entities;
using Beverage_Tracker_App.Model.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace Beverage_Tracker_App.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransactionsController : ControllerBase
{
    protected TransactionsRepository Repository { get; }
    public TransactionsController(TransactionsRepository repository)
    {
        Repository = repository;
    }

    [HttpGet("{id}")]
    public ActionResult<Transactions> GetTransaction([FromRoute] long id)
    {
        Transactions transaction = Repository.GetTransactionById(id);
        if (transaction == null)
        {
            return NotFound();
        }
        return Ok(transaction);
    }

    [HttpGet]
    public ActionResult<IEnumerable<Transactions>> GetTransactions()
    {
        return Ok(Repository.GetTransactions());
    }

    [HttpPost]
    public ActionResult Post([FromBody] Transactions transaction)
    {
        if (transaction == null)
        {
            return BadRequest("Transaction info not correct");
        }
        bool status = Repository.InsertTransaction(transaction);
        if (status)
        {
            return Ok();
        }
        return BadRequest();
    }

    [HttpPut]
    public ActionResult UpdateTransaction([FromBody] Transactions transaction)
    {
        if (transaction == null)
        {
            return BadRequest("Transaction info not correct");
        }
        Transactions existingTransaction = Repository.GetTransactionById(transaction.TransactionId);
        if (existingTransaction == null)
        {
            return NotFound($"Transaction with id {transaction.TransactionId} not found");
        }
        bool status = Repository.UpdateTransaction(transaction);
        if (status)
        {
            return Ok();
        }
        return BadRequest("Something went wrong");
    }

    [HttpDelete("{id}")]
    public ActionResult DeleteTransaction([FromRoute] long id)
    {
        Transactions existingTransaction = Repository.GetTransactionById(id);
        if (existingTransaction == null)
        {
            return NotFound($"Transaction with id {id} not found");
        }
        bool status = Repository.DeleteTransaction(id);
        if (status)
        {
            return NoContent();
        }
        return BadRequest($"Unable to delete transaction with id {id}");
    }
}
