namespace Beverage_Tracker_App.Model.Entities;

public class Transactions
{
    public Transactions() { }
    public Transactions(long id) { TransactionId = id; }
    public long TransactionId { get; set; }
    public DateTime TransactionDate { get; set; }
    public long UserId { get; set; }
    public int BeverageId { get; set; }
    public int Quantity { get; set; }
}
