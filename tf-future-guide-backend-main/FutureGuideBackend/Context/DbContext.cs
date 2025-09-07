using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using DotNetEnv;
using MongoDB.Driver;
using FutureGuideBackend.Models;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using System.Text.Json;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<Career> Careers { get; set; }
    public DbSet<University> Universities { get; set; }
    public DbSet<Resource> Resources { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        var stringListConverter = new ValueConverter<List<string>, string>(
            v => JsonSerializer.Serialize(v, (JsonSerializerOptions)null!),
            v => JsonSerializer.Deserialize<List<string>>(v, (JsonSerializerOptions)null!) ?? new List<string>()
        );

        // Configure Career model
        modelBuilder.Entity<Career>()
            .Property(e => e.Skills)
            .HasConversion(stringListConverter);
        modelBuilder.Entity<Career>()
            .Property(e => e.Education)
            .HasConversion(stringListConverter);
        modelBuilder.Entity<Career>()
            .Property(e => e.Companies)
            .HasConversion(stringListConverter);

        // Configure University model
        modelBuilder.Entity<University>()
            .Property(e => e.StemPrograms)
            .HasConversion(stringListConverter);
        modelBuilder.Entity<University>()
            .Property(e => e.StemResearch)
            .HasConversion(stringListConverter);

        // Configure University ID as string
        modelBuilder.Entity<University>()
            .Property(e => e.Id)
            .ValueGeneratedOnAdd();
    }
}
