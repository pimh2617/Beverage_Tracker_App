using System;
using Beverage_Tracker_App.Model.Entities;
using Microsoft.Extensions.Configuration;
using Npgsql;
using NpgsqlTypes;
namespace Beverage_Tracker_App.Model.Repositories;

public class UserRepository : BaseRepository
{
    public UserRepository(IConfiguration configuration) : base(configuration) { }
    public User GetUserById(long id)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from users where user_id = @id";
            cmd.Parameters.Add("@id", NpgsqlDbType.Numeric).Value = id;
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                if (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    return new User(Convert.ToInt64(data["user_id"]))
                    {
                        UserName = data["user_name"].ToString(),
                        UserPin = Convert.ToInt32(data["user_pin"]),
                        LocationId = Convert.ToInt32(data["location_id"]),
                        Amount = Convert.ToInt64(data["amount"]),
                        IsAdmin = Convert.ToBoolean(data["is_admin"])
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
    public List<User> GetUsers()
    {
        NpgsqlConnection dbConn = null;
        var users = new List<User>();
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from users";
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                while (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    User u = new User(Convert.ToInt64(data["user_id"]))
                    {
                        UserName = data["user_name"].ToString(),
                        UserPin = Convert.ToInt32(data["user_pin"]),
                        LocationId = Convert.ToInt32(data["location_id"]),
                        Amount = Convert.ToInt64(data["amount"]),
                        IsAdmin = Convert.ToBoolean(data["is_admin"])
                    };
                    users.Add(u);
                }
            }
            return users;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    //add a new user
    public bool InsertUser(User u)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            dbConn = new NpgsqlConnection(ConnectionString);
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = @"
insert into users
(user_id, user_name, user_pin, location_id, amount)
values
(@user_id, @user_name, @user_pin, @location_id, @amount)
";
            //adding parameters in a better way
            cmd.Parameters.AddWithValue("@user_id", NpgsqlDbType.Numeric, u.UserId);
            cmd.Parameters.AddWithValue("@user_name", NpgsqlDbType.Varchar, u.UserName);
            cmd.Parameters.AddWithValue("@user_pin", NpgsqlDbType.Numeric, u.UserPin);
            cmd.Parameters.AddWithValue("@location_id", NpgsqlDbType.Numeric, u.LocationId);
            cmd.Parameters.AddWithValue("@amount", NpgsqlDbType.Numeric, u.Amount);
            //will return true if all goes well
            bool result = InsertData(dbConn, cmd);
            return result;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    public bool UpdateUser(User u)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
update users set
user_name=@user_name,
user_pin=@user_pin,
location_id=@location_id,
amount=@amount,
is_admin=@is_admin
where
user_id = @id";
        cmd.Parameters.AddWithValue("@user_name", NpgsqlDbType.Varchar, u.UserName);
        cmd.Parameters.AddWithValue("@user_pin", NpgsqlDbType.Numeric, u.UserPin);
        cmd.Parameters.AddWithValue("@location_id", NpgsqlDbType.Numeric, u.LocationId);
        cmd.Parameters.AddWithValue("@amount", NpgsqlDbType.Numeric, u.Amount);
        cmd.Parameters.AddWithValue("@is_admin", NpgsqlDbType.Boolean, u.IsAdmin);
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, u.UserId);
        bool result = UpdateData(dbConn, cmd);
        return result;
    }
    public bool DeleteUser(long id)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
delete from users
where user_id = @id
";
        //adding parameters in a better way
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, id);
        //will return true if all goes well
        bool result = DeleteData(dbConn, cmd);
        return result;
    }
}