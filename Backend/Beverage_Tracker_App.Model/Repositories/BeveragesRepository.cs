using System;
using Beverage_Tracker_App.Model.Entities;
using Microsoft.Extensions.Configuration;
using Npgsql;
using NpgsqlTypes;
namespace Beverage_Tracker_App.Model.Repositories;

public class BeveragesRepository : BaseRepository
{
    public BeveragesRepository(IConfiguration configuration) : base(configuration) { }
    public Beverages GetBeverageById(int id)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from beverages where beverage_id = @id";
            cmd.Parameters.Add("@id", NpgsqlDbType.Numeric).Value = id;
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                if (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    return new Beverages(Convert.ToInt32(data["beverage_id"]))
                    {
                        BeverageName = data["beverage_name"].ToString(),
                        Price = Convert.ToInt32(data["price"])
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
    public List<Beverages> GetBeverages()
    {
        NpgsqlConnection dbConn = null;
        var beverages = new List<Beverages>();
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from beverages";
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                while (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    Beverages b = new Beverages(Convert.ToInt32(data["beverage_id"]))
                    {
                        BeverageName = data["beverage_name"].ToString(),
                        Price = Convert.ToInt32(data["price"])
                    };
                    beverages.Add(b);
                }
            }
            return beverages;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    //add a new beverage
    public bool InsertBeverage(Beverages b)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            dbConn = new NpgsqlConnection(ConnectionString);
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = @"
insert into beverages
(beverage_id, beverage_name, price)
values
(@beverage_id, @beverage_name, @price)
";
            //adding parameters in a better way
            cmd.Parameters.AddWithValue("@beverage_id", NpgsqlDbType.Numeric, b.BeverageId);
            cmd.Parameters.AddWithValue("@beverage_name", NpgsqlDbType.Varchar, b.BeverageName);
            cmd.Parameters.AddWithValue("@price", NpgsqlDbType.Numeric, b.Price);
            //will return true if all goes well
            bool result = InsertData(dbConn, cmd);
            return result;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    public bool UpdateBeverage(Beverages b)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
update beverages set
beverage_name=@beverage_name,
price=@price
where
beverage_id = @id";
        cmd.Parameters.AddWithValue("@beverage_name", NpgsqlDbType.Varchar, b.BeverageName);
        cmd.Parameters.AddWithValue("@price", NpgsqlDbType.Numeric, b.Price);
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, b.BeverageId);
        bool result = UpdateData(dbConn, cmd);
        return result;
    }
    public bool DeleteBeverage(int id)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
delete from beverages
where beverage_id = @id
";
        //adding parameters in a better way
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, id);
        //will return true if all goes well
        bool result = DeleteData(dbConn, cmd);
        return result;
    }
}
