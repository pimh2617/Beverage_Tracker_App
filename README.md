# Beverage Tracker App

A small web app for tracking beverages, fridge stock, locations, users and purchase transactions.

```
Angular frontend (localhost:4200) ──HTTP──> ASP.NET Core API (localhost:5118) ──SQL──> PostgreSQL (localhost:5432)
```

| Folder | Contents |
|---|---|
| `Backend/Beverage_Tracker_App.API` | ASP.NET Core Web API (controllers, Swagger) |
| `Backend/Beverage_Tracker_App.Model` | Entities and repositories (Npgsql, plain SQL) |
| `Frontend/Beverage_Tracker_App.NG` | Angular frontend (list pages, cards, HTTP services) |

## Prerequisites

- [.NET SDK 10](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (LTS) and npm
- [PostgreSQL](https://www.postgresql.org/download/)

## 1. Database

Create a PostgreSQL database named `Beverage_Tracker_App` with these tables:

| Table | Columns |
|---|---|
| `beverages` | `beverage_id`, `beverage_name`, `price` |
| `locations` | `location_id`, `location_name` |
| `fridge` | `fridge_id`, `location_id`, `beverage_id`, `stock` |
| `users` | `user_id`, `user_name`, `user_pin`, `location_id`, `amount` |
| `transactions` | `transaction_id`, `transaction_date`, `user_id`, `beverage_id`, `quantity` |

## 2. Backend

The connection string in `appsettings.json` contains the placeholder `YOUR_PASSWORD`. Keep your real password out of the repository by storing it as a user secret:

```bash
cd Backend/Beverage_Tracker_App.API
dotnet user-secrets set "ConnectionStrings:AppProgDb" "Host=localhost;Port=5432;Username=postgres;Password=<your password>;Database=Beverage_Tracker_App"
dotnet run --launch-profile http
```

The API runs on http://localhost:5118. Swagger UI is available at http://localhost:5118/swagger.

## 3. Frontend

```bash
cd Frontend/Beverage_Tracker_App.NG
npm install
npm start
```

Open http://localhost:4200 and use the navigation links to view the lists.

## API endpoints

Every resource supports the same operations:

| Method | Route | Action |
|---|---|---|
| `GET` | `/api/{resource}` | List all |
| `GET` | `/api/{resource}/{id}` | Get one |
| `POST` | `/api/{resource}` | Create |
| `PUT` | `/api/{resource}` | Update |
| `DELETE` | `/api/{resource}/{id}` | Delete |

Resources: `beverages`, `fridge`, `location`, `transactions`, `user`.

## Troubleshooting

- **Lists stay empty:** check that the API is running (open http://localhost:5118/swagger) and look at the browser console (F12) for errors.
- **API returns 500:** check the connection string and password (`dotnet user-secrets list`), and that PostgreSQL is running.
- **Changes in the backend don't show up:** stop and restart the API; hot reload does not pick up renamed properties.
