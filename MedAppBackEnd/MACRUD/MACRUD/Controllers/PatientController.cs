using MACRUD.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MACRUD.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PatientController : ControllerBase
    {
        private readonly MADBContext mADBContext;

        public PatientController(MADBContext mADBContext)
        {
            this.mADBContext = mADBContext;
        }

        // ------------------ VIEW ALL PATIENTS ------------------
        // Admin, Doctor, Assistant can view
        [Authorize(Roles = "Admin,Doctor,Assistant")]
        [HttpGet]
        public IActionResult GetAllPatients()
        {
            return Ok(mADBContext.Patients.ToList());
        }

        // ------------------ VIEW SINGLE PATIENT ------------------
        [Authorize(Roles = "Admin,Doctor,Assistant")]
        [HttpGet("{id:guid}")]
        public IActionResult GetPatientById(Guid id)
        {
            var patient = mADBContext.Patients.Find(id);
            if (patient == null) return NotFound();
            return Ok(patient);
        }

        [Authorize(Roles = "Admin,Doctor,Assistant")]
        [HttpGet("GetPatientByName")]
        public Patient GetPatientByName(string name)
        {
            return mADBContext.Patients.FirstOrDefault(x => x.Name == name);
        }

        [Authorize(Roles = "Admin,Doctor,Assistant")]
        [HttpGet("GetPatientBySurname")]
        public Patient GetPatientBySurname(string surname)
        {
            return mADBContext.Patients.FirstOrDefault(x => x.Surname == surname);
        }

        [Authorize(Roles = "Admin,Doctor,Assistant")]
        [HttpGet("GetPatientByUsername")]
        public Patient GetPatientByUsername(string username)
        {
            return mADBContext.Patients.FirstOrDefault(x => x.UserName == username);
        }

        // ------------------ ADD PATIENT ------------------
        // Only Admin can add new patients
        [Authorize(Roles = "Admin,Assistant")]
        [HttpPost]
        public IActionResult AddPatient(AddPatientDto addPatientDto)
        {
            var patient = new Patient()
            {
                Name = addPatientDto.Name,
                Surname = addPatientDto.Surname,
                UserName = addPatientDto.UserName,
                Gender = addPatientDto.gender,
                Email = addPatientDto.Email,
                HomeAddress = addPatientDto.HomeAddress,
                PhoneNumber = addPatientDto.PhoneNumber,
                HasMedicalAid = addPatientDto.HasMedicalAid,
                MedicalAid = addPatientDto.MedicalAid
            };

            mADBContext.Patients.Add(patient);
            mADBContext.SaveChanges();
            return Ok(patient);
        }

        // ------------------ UPDATE PATIENT ------------------
        // Admin and Assistant can update
        [Authorize(Roles = "Admin,Assistant")]
        [HttpPut("{id:guid}")]
        public IActionResult UpdatePatient(Guid id, UpdatePatientDto updatePatientDto)
        {
            var patient = mADBContext.Patients.Find(id);
            if (patient == null) return NotFound();

            patient.Name = updatePatientDto.Name;
            patient.Surname = updatePatientDto.Surname;
            patient.UserName = updatePatientDto.UserName;
            patient.Gender = updatePatientDto.Gender;
            patient.Email = updatePatientDto.Email;
            patient.HomeAddress = updatePatientDto.HomeAddress;
            patient.PhoneNumber = updatePatientDto.PhoneNumber;
            patient.HasMedicalAid = updatePatientDto.HasMedicalAid;
            patient.MedicalAid = updatePatientDto.MedicalAid;

            mADBContext.SaveChanges();
            return Ok(patient);
        }

        // ------------------ DELETE PATIENT ------------------
        // Admin and Assistant can delete
        [Authorize(Roles = "Admin,Assistant")]
        [HttpDelete("{id:guid}")]
        public IActionResult DeletePatient(Guid id)
        {
            var patient = mADBContext.Patients.Find(id);
            if (patient == null) return NotFound();

            mADBContext.Patients.Remove(patient);
            mADBContext.SaveChanges();
            return Ok(patient);
        }
    }
}
