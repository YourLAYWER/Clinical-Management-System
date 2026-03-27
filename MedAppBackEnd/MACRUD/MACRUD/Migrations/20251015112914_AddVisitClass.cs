using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MACRUD.Migrations
{
    /// <inheritdoc />
    public partial class AddVisitClass : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Visits_Patients_PatientId",
                table: "Visits");

            migrationBuilder.RenameColumn(
                name: "PatientId",
                table: "Visits",
                newName: "patientId");

            migrationBuilder.RenameIndex(
                name: "IX_Visits_PatientId",
                table: "Visits",
                newName: "IX_Visits_patientId");

            migrationBuilder.AddForeignKey(
                name: "FK_Visits_Patients_patientId",
                table: "Visits",
                column: "patientId",
                principalTable: "Patients",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Visits_Patients_patientId",
                table: "Visits");

            migrationBuilder.RenameColumn(
                name: "patientId",
                table: "Visits",
                newName: "PatientId");

            migrationBuilder.RenameIndex(
                name: "IX_Visits_patientId",
                table: "Visits",
                newName: "IX_Visits_PatientId");

            migrationBuilder.AddForeignKey(
                name: "FK_Visits_Patients_PatientId",
                table: "Visits",
                column: "PatientId",
                principalTable: "Patients",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
