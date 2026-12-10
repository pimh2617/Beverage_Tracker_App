namespace Beverage_Tracker_App.Model.Entities;

public class User
{
    public User() { }
    public User(long id) { UserId = id; }
    public long UserId { get; set; }
    public string UserName { get; set; }
    public int UserPin { get; set; }
    public int LocationId { get; set; }
    public long Amount { get; set; }
    public bool IsAdmin { get; set; }
}
