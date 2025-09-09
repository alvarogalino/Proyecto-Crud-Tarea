using System.ComponentModel.DataAnnotations;

namespace TareasApp.Backend.Models
{
    public class Tarea
    {
        [Key] // Indica que Id es la clave primaria
        public int Id { get; set; }

        [Required] // Indica que el nombre es un campo requerido
        [StringLength(100)] // Limita la longitud del nombre
        public required string Titulo { get; set; }

        [StringLength(500)] // Limita la longitud de la descripción
        public string? Descripcion { get; set; }

        
        public Boolean Completada { get; set; }
    }
}
