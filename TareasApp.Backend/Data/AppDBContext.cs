using Microsoft.EntityFrameworkCore;
using TareasApp.Backend.Models; 

namespace TareasApp.Backend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        
        public DbSet<Tarea> Tareas { get; set; }        
        
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            
            base.OnModelCreating(modelBuilder);

            
            modelBuilder.Entity<Tarea>(tb =>
            {
                
                
                tb.ToTable("Tareas");
                
                tb.HasKey(col => col.Id);             
                                
                tb.Property(col => col.Id)
                  .ValueGeneratedOnAdd();
                
                tb.Property(col => col.Titulo)
                  .HasMaxLength(100)
                  .IsRequired();
                
                tb.Property(col => col.Descripcion)
                  .HasMaxLength(500);
               
                tb.Property(col => col.Completada)
                  .IsRequired();
            });
        }
    }
}


