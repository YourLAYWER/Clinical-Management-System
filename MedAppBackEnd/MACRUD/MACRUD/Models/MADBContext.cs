using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace MACRUD.Models
{
    public class MADBContext : IdentityDbContext
    {

        public MADBContext(DbContextOptions options):  base(options) { }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder); // VERY IMPORTANT — includes Identity tables setup

            SeedRoles(builder);
        }


        private void SeedRoles(ModelBuilder builder)
        {
            builder.Entity<IdentityRole>().HasData
                (
                    new IdentityRole() { Name = "Admin", ConcurrencyStamp = "1", NormalizedName = "ADMIN" },
                    new IdentityRole() { Name = "Doctor", ConcurrencyStamp = "2", NormalizedName = "DOCTOR" },
                     new IdentityRole() { Name = "Assistant", ConcurrencyStamp = "3", NormalizedName = "ASSISTANT" }
                );
        }

        public DbSet<Patient> Patients {  get; set; } 
        public DbSet<Visit> Visits { get; set; }
    }
}
