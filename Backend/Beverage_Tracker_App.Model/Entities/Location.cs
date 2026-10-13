namespace Beverage_Tracker_App.Model.Entities;

public class Location
{
    public Location() { }
    public Location(int id) { LocationId = id; }
    public int LocationId { get; set; }
    public string LocationName { get; set; }
}
