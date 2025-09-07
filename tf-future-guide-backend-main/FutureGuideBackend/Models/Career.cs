using System.ComponentModel.DataAnnotations;

public class Career
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Field { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string Description { get; set; } = string.Empty;

    // Note: EF Core does not support List<string> directly. Consider using a value converter or storing as JSON/string.
    public List<string> Skills { get; set; } = new();

    [MaxLength(50)]
    public string AverageSalary { get; set; } = string.Empty;

    public List<string> Education { get; set; } = new();

    [MaxLength(50)]
    public string JobGrowth { get; set; } = string.Empty; 

    public List<string> Companies { get; set; } = new();
}
