using System;
using Beverage_Tracker_App.Model.Entities;
using Microsoft.Extensions.Configuration;
using Npgsql;
using NpgsqlTypes;
namespace Beverage_Tracker_App.Model.Repositories;

public class TransactionsRepository : BaseRepository
{
    public TransactionsRepository(IConfiguration configuration) : base(configuration) { }
    public Transactions GetTransactionById(long id)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from transactions where transaction_id = @id";
            cmd.Parameters.Add("@id", NpgsqlDbType.Numeric).Value = id;
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                if (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    return new Transactions(Convert.ToInt64(data["transaction_id"]))
                    {
                        TransactionDate = (DateTime)data["transaction_date"],
                        UserId = Convert.ToInt64(data["user_id"]),
                        BeverageId = Convert.ToInt32(data["beverage_id"]),
                        Quantity = Convert.ToInt32(data["quantity"])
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
    public List<Transactions> GetTransactions()
    {
        NpgsqlConnection dbConn = null;
        var transactions = new List<Transactions>();
        try
        {
            //create a new connection for database
            dbConn = new NpgsqlConnection(ConnectionString);
            //creating an SQL command
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = "select * from transactions";
            //call the base method to get data
            var data = GetData(dbConn, cmd);
            if (data != null)
            {
                while (data.Read()) //every time loop runs it reads next like from fetched rows
                {
                    Transactions t = new Transactions(Convert.ToInt64(data["transaction_id"]))
                    {
                        TransactionDate = (DateTime)data["transaction_date"],
                        UserId = Convert.ToInt64(data["user_id"]),
                        BeverageId = Convert.ToInt32(data["beverage_id"]),
                        Quantity = Convert.ToInt32(data["quantity"])
                    };
                    transactions.Add(t);
                }
            }
            return transactions;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    //add a new transaction
    public bool InsertTransaction(Transactions t)
    {
        NpgsqlConnection dbConn = null;
        try
        {
            dbConn = new NpgsqlConnection(ConnectionString);
            var cmd = dbConn.CreateCommand();
            cmd.CommandText = @"
insert into transactions
(transaction_id, transaction_date, user_id, beverage_id, quantity)
values
(@transaction_id, @transaction_date, @user_id, @beverage_id, @quantity)
";
            //adding parameters in a better way
            cmd.Parameters.AddWithValue("@transaction_id", NpgsqlDbType.Numeric, t.TransactionId);
            cmd.Parameters.AddWithValue("@transaction_date", NpgsqlDbType.Timestamp, t.TransactionDate);
            cmd.Parameters.AddWithValue("@user_id", NpgsqlDbType.Numeric, t.UserId);
            cmd.Parameters.AddWithValue("@beverage_id", NpgsqlDbType.Numeric, t.BeverageId);
            cmd.Parameters.AddWithValue("@quantity", NpgsqlDbType.Numeric, t.Quantity);
            //will return true if all goes well
            bool result = InsertData(dbConn, cmd);
            return result;
        }
        finally
        {
            dbConn?.Close();
        }
    }
    public bool UpdateTransaction(Transactions t)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
update transactions set
transaction_date=@transaction_date,
user_id=@user_id,
beverage_id=@beverage_id,
quantity=@quantity
where
transaction_id = @id";
        cmd.Parameters.AddWithValue("@transaction_date", NpgsqlDbType.Timestamp, t.TransactionDate);
        cmd.Parameters.AddWithValue("@user_id", NpgsqlDbType.Numeric, t.UserId);
        cmd.Parameters.AddWithValue("@beverage_id", NpgsqlDbType.Numeric, t.BeverageId);
        cmd.Parameters.AddWithValue("@quantity", NpgsqlDbType.Numeric, t.Quantity);
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, t.TransactionId);
        bool result = UpdateData(dbConn, cmd);
        return result;
    }
    public bool DeleteTransaction(long id)
    {
        var dbConn = new NpgsqlConnection(ConnectionString);
        var cmd = dbConn.CreateCommand();
        cmd.CommandText = @"
delete from transactions
where transaction_id = @id
";
        //adding parameters in a better way
        cmd.Parameters.AddWithValue("@id", NpgsqlDbType.Numeric, id);
        //will return true if all goes well
        bool result = DeleteData(dbConn, cmd);
        return result;
    }
}
