using Beverage_Tracker_App.Model.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddScoped<BeveragesRepository, BeveragesRepository>();
builder.Services.AddScoped<UserRepository, UserRepository>();
builder.Services.AddScoped<FridgeRepository, FridgeRepository>();
builder.Services.AddScoped<LocationRepository, LocationRepository>();
builder.Services.AddScoped<TransactionsRepository, TransactionsRepository>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

//app.UseHttpsRedirection();

app.UseCors(policy => policy.AllowAnyHeader().AllowAnyMethod().AllowAnyOrigin());
app.UseAuthorization();

app.MapControllers();

app.Run();
