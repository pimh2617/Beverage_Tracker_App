namespace Beverage_Tracker_App.Model.Entities;

public class Beverages
{
    public Beverages() { }
    public Beverages(int id) { BeverageId = id; }
    public int BeverageId { get; set; }
    public string BeverageName { get; set; }
    public int Price { get; set; }

}


