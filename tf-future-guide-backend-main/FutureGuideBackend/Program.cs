using Microsoft.EntityFrameworkCore;
using DotNetEnv;
using FutureGuideBackend.Models;
using FutureGuideBackend.Seed;
using Microsoft.Extensions.Options;
using MongoDB.Driver;
using FutureGuideBackend.Services;

namespace FutureGuideBackend
{
    public class Program
    {
        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            DotNetEnv.Env.Load();

            var mongoSettings = new MongoDBSettings
            {
                ConnectionString = Environment.GetEnvironmentVariable("MONGO_CONNECTION_STRING")
                    ?? throw new InvalidOperationException("Missing Mongo connection string."),
                DatabaseName = Environment.GetEnvironmentVariable("MONGO_DATABASE")
                    ?? throw new InvalidOperationException("Missing Mongo database name."),
            };

            builder.Services.AddSingleton(mongoSettings);
            builder.Services.AddSingleton<IQuizService, QuizService>();
            builder.Services.AddSingleton<ICareerService, CareerService>();

            builder.Services.AddSingleton<IMongoClient>(sp =>
            {
                var settings = sp.GetRequiredService<MongoDBSettings>();
                return new MongoClient(settings.ConnectionString);
            });

            builder.Services.AddSingleton<IMongoDatabase>(sp =>
            {
                var settings = sp.GetRequiredService<MongoDBSettings>();
                var client = sp.GetRequiredService<IMongoClient>();
                return client.GetDatabase(settings.DatabaseName);
            });

            builder.Services.AddSingleton<DatabaseSeeder>();

            builder.Services.Configure<DatabaseSettings>(
                builder.Configuration.GetSection("DatabaseSettings"));

            // Add services to the container.
            builder.Services.AddControllers();
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            // Add Entity Framework Core
            builder.Services.AddDbContext<AppDbContext>(options =>
                options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection") ??
                    "Server=(localdb)\\mssqllocaldb;Database=FutureGuideDb;Trusted_Connection=True;"));

            // Add CORS policy
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowFrontend",
                    policy =>
                    {
                        policy.WithOrigins("http://localhost:3000")
                              .AllowAnyHeader()
                              .AllowAnyMethod();
                    });
            });

            var app = builder.Build();

            using (var scope = app.Services.CreateScope())
            {
                var seeder = scope.ServiceProvider.GetRequiredService<DatabaseSeeder>();
                await seeder.SeedAsync();
                Console.WriteLine("Database seeded successfully.");
            }

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            // app.UseHttpsRedirection();
            app.UseCors("AllowFrontend");
            app.MapControllers(); // Enable controller routing

            app.Run();
        }
    }
}