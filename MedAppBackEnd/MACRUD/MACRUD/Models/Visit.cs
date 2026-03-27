using Microsoft.Identity.Client;

namespace MACRUD.Models
{
    public class Visit
    {
        public Guid Id { get; set; }
        public DateTime VisitDate{ get; set; } = DateTime.Now;
        public string Notes { get; set; }

       
        public Guid patientId { get; set; }
        public Patient Patient { get; set; }
    }
}
