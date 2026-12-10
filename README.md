# Beverage Tracker App

App for tracking drinks taken from the office fridge.

- Backend: ASP.NET Core Web API (Backend folder)
- Frontend: Angular (Frontend folder)
- Database: PostgreSQL

## How to run

### 1. Database

Create a database called `Beverage_Tracker_App_Final` in pgAdmin. Open the Query Tool and run `beverage_tracker_final.sql`.

| Table | Columns |
|---|---|
| `beverages` | `beverage_id`, `beverage_name`, `price` |
| `locations` | `location_id`, `location_name` |
| `fridge` | `fridge_id`, `location_id`, `beverage_id`, `stock` |
| `users` | `user_id`, `user_name`, `user_pin`, `location_id`, `amount`, `is_admin` |
| `transactions` | `transaction_id`, `transaction_date`, `user_id`, `beverage_id`, `quantity` |

### 2. Backend

```bash
cd Backend/Beverage_Tracker_App.API
dotnet user-secrets set "ConnectionStrings:AppProgDb" "Host=localhost;Port=5432;Username=postgres;Password=<your password>;Database=Beverage_Tracker_App_Final"
dotnet run --launch-profile http
```

Swagger: http://localhost:5118/swagger

### 3. Frontend

```bash
cd Frontend/Beverage_Tracker_App.NG
npm install
npm start
```

Open http://localhost:4200

## Test users

- Anna Schmidt, PIN 1234 (admin)
- Ben Miller, PIN 4321

## Troubleshooting

- **Lists stay empty:** check that the API is running (open http://localhost:5118/swagger) and look at the browser console (F12) for errors.
- **API returns 500:** check the connection string and password (`dotnet user-secrets list`), and that PostgreSQL is running.
- **Changes in the backend don't show up:** stop and restart the API; hot reload does not pick up renamed properties.