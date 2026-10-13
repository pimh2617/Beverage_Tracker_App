using System;
using Beverage_Tracker_App.Model.Entities;
using Microsoft.Extensions.Configuration;
using Npgsql;
using NpgsqlTypes;
namespace Beverage_Tracker_App.Model.Repositories;

public class FridgeRepository : BaseRepository
{
    public FridgeRepository(IConfiguration configuration) : base(configuration) { }
    public Fridge GetFridgeById(int id)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from fridge where fridge_id = @id";
            cmd.Parameters.Add("@id", NpgsqlDbType.Numeric).Value = id;
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                if (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    return new Fridge(Convert.ToInt32(data["fridge_id"]))
                    {
                        LocationId = Convert.ToInt32(data["location_id"]),
                        BeverageId = Convert.ToInt32(data["beverage_id"]),
                        Stock = Convert.ToInt32(data["stock"])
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
    public List<Fridge> GetFridges()
    {
        NpgsqlConnection dbConn = null;
        var fridges = new List<Fridge>();
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from fridge";
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                while (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    Fridge f = new Fridge(Convert.ToInt32(data["fridge_id"]))
                    {
                        LocationId = Convert.ToInt32(data["location_id"]),
                        BeverageId = Convert.ToInt32(data["beverage_id"]),
                        Stock = Convert.ToInt32(data["stock"])
                    };
                    fridges.Add(f);
                }
            }
            return fridges;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    //add a new fridge entry
    public bool InsertFridge(Fridge f)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            dbConn = new NpgsqlConnection(ConnectionString);
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = @"
insert into fridge
(fridge_id, location_id, beverage_id, stock)
values
(@fridge_id, @location_id, @beverage_id, @stock)
";
            //adding parameters in a better way
            cmd.Parameters.AddWithValue("@fridge_id", NpgsqlDbType.Numeric, f.FridgeId);
            cmd.Parameters.AddWithValue("@location_id", NpgsqlDbType.Numeric, f.LocationId);
            cmd.Parameters.AddWithValue("@beverage_id", NpgsqlDbType.Numeric, f.BeverageId);
            cmd.Parameters.AddWithValue("@stock", NpgsqlDbType.Numeric, f.Stock);
            //will return true if all goes well
            bool result = InsertData(dbConn, cmd);
            return result;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    public bool UpdateFridge(Fridge f)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
update fridge set
location_id=@location_id,
beverage_id=@beverage_id,
stock=@stock
where
fridge_id = @id";
        cmd.Parameters.AddWithValue("@location_id", NpgsqlDbType.Numeric, f.LocationId);
        cmd.Parameters.AddWithValue("@beverage_id", NpgsqlDbType.Numeric, f.BeverageId);
        cmd.Parameters.AddWithValue("@stock", NpgsqlDbType.Numeric, f.Stock);
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, f.FridgeId);
        bool result = UpdateData(dbConn, cmd);
        return result;
    }
    public bool DeleteFridge(int id)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
delete from fridge
where fridge_id = @id
";
        //adding parameters in a better way
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, id);
        //will return true if all goes well
        bool result = DeleteData(dbConn, cmd);
        return result;
    }
}
