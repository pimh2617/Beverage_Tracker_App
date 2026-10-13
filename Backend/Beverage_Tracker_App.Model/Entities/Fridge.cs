namespace Beverage_Tracker_App.Model.Entities;

public class Fridge
{
    public Fridge() { }
    public Fridge(int id) { FridgeId = id; }
    public int FridgeId { get; set; }
    public int LocationId { get; set; }
    public int BeverageId { get; set; }
    public int Stock { get; set; }
}
