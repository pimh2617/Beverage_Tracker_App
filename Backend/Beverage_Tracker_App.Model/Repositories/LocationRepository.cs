using System;
using Beverage_Tracker_App.Model.Entities;
using Microsoft.Extensions.Configuration;
using Npgsql;
using NpgsqlTypes;
namespace Beverage_Tracker_App.Model.Repositories;

public class LocationRepository : BaseRepository
{
    public LocationRepository(IConfiguration configuration) : base(configuration) { }
    public Location GetLocationById(int id)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from locations where location_id = @id";
            cmd.Parameters.Add("@id", NpgsqlDbType.Numeric).Value = id;
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                if (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    return new Location(Convert.ToInt32(data["location_id"]))
                    {
                        LocationName = data["location_name"].ToString()
                    };
                }
            }
            return null;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    public List<Location> GetLocations()
    {
        NpgsqlConnection dbConn = null;
        var locations = new List<Location>();
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from locations";
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                while (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    Location l = new Location(Convert.ToInt32(data["location_id"]))
                    {
                        LocationName = data["location_name"].ToString()
                    };
                    locations.Add(l);
                }
            }
            return locations;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    //add a new location
    public bool InsertLocation(Location l)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            dbConn = new NpgsqlConnection(ConnectionString);
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = @"
insert into locations
(location_id, location_name)
values
(@location_id, @location_name)
";
            //adding parameters in a better way
            cmd.Parameters.AddWithValue("@location_id", NpgsqlDbType.Numeric, l.LocationId);
            cmd.Parameters.AddWithValue("@location_name", NpgsqlDbType.Varchar, l.LocationName);
            //will return true if all goes well
            bool result = InsertData(dbConn, cmd);
            return result;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    public bool UpdateLocation(Location l)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
update locations set
location_name=@location_name
where
location_id = @id";
        cmd.Parameters.AddWithValue("@location_name", NpgsqlDbType.Varchar, l.LocationName);
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, l.LocationId);
        bool result = UpdateData(dbConn, cmd);
        return result;
    }
    public bool DeleteLocation(int id)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
delete from locations
where location_id = @id
";
        //adding parameters in a better way
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, id);
        //will return true if all goes well
        bool result = DeleteData(dbConn, cmd);
        return result;
    }
}
