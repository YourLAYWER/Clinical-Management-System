using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace MACRUD.Migrations
{
    /// <inheritdoc />
    public partial class UserRoles : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[,]
                {
                    { "0059c84c-45e3-4a13-9441-7fb89629de99", "1", "Admin", "ADMIN" },
                    { "05f61d6e-77f5-44e0-93ed-3c00abd138e0", "3", "Assistant", "ASSISTANT" },
                    { "d3dbf3cd-8ea0-4e1c-994d-65d78eccb077", "2", "Doctor", "DOCTOR" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "0059c84c-45e3-4a13-9441-7fb89629de99");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "05f61d6e-77f5-44e0-93ed-3c00abd138e0");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "d3dbf3cd-8ea0-4e1c-994d-65d78eccb077");
        }
    }
}
