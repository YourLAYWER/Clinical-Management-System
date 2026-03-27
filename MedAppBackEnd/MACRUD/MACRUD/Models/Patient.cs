namespace MACRUD.Models
{
    public class Patient
    {
        public Guid Id { get; set; }
        public required string Name { get; set; }

        public required string Surname { get; set; }

        public required string UserName { get; set; }

        public required string Gender { get; set; }

        public  required   string Email { get; set; }

        public required string HomeAddress { get; set; }

        //public Address HomeAddress { get; set; }

        public required string PhoneNumber { get; set; }

        public required bool HasMedicalAid { get; set; }
        public string? MedicalAid { get; set; }


        public ICollection<Visit> Visits { get; set; }


    }
}
