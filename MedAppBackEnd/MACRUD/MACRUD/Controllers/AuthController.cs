using MACRUD.Models.Authentication.SignUp;
using MACRUD.Models.Authentication.Login;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace MACRUD.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<IdentityUser> _userManager;
        private readonly SignInManager<IdentityUser> _signInManager;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly IConfiguration _configuration;

        public AuthController(
            UserManager<IdentityUser> userManager,
            SignInManager<IdentityUser> signInManager,
            RoleManager<IdentityRole> roleManager,
            IConfiguration configuration)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _roleManager = roleManager;
            _configuration = configuration;
        }

        // ------------------ REGISTER ------------------
        //[HttpPost("register")]
        //public async Task<IActionResult> Register([FromBody] RegisterUser registerUser, [FromQuery] string role)
        //{
        //    if (!ModelState.IsValid)
        //        return BadRequest(ModelState);

        //    // Check if user already exists
        //    var userExist = await _userManager.FindByEmailAsync(registerUser.Email);
        //    if (userExist != null)
        //        return StatusCode(StatusCodes.Status403Forbidden, "User already exists");

        //    // Create user
        //    var user = new IdentityUser
        //    {
        //        UserName = registerUser.Username ?? registerUser.Email,
        //        Email = registerUser.Email,
        //        EmailConfirmed = true // optional, prevents some errors
        //    };

        //    var result = await _userManager.CreateAsync(user, registerUser.Password);
        //    if (!result.Succeeded)
        //        return BadRequest(result.Errors);

        //    // Assign role if specified and exists
        //    if (!string.IsNullOrEmpty(role) && await _roleManager.RoleExistsAsync(role))
        //    {
        //        await _userManager.AddToRoleAsync(user, role);
        //    }

        //    // Generate JWT token safely
        //    string token = string.Empty;
        //    try
        //    {
        //        token = await GenerateJwtToken(user);
        //    }
        //    catch
        //    {
        //        // Optionally log the exception
        //        // If token generation fails, we still return user creation success
        //        return Ok(new
        //        {
        //            Status = "Success",
        //            Message = "User registered successfully, but token generation failed"
        //        });
        //    }

        //    return Ok(new
        //    {
        //        Status = "Success",
        //        Message = "User registered successfully",
        //        Token = token
        //    });
        //}

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterUser registerUser, [FromQuery] string role)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var userExist = await _userManager.FindByEmailAsync(registerUser.Email);
            if (userExist != null)
                return StatusCode(StatusCodes.Status403Forbidden, "User already exists");

            var user = new IdentityUser
            {
                UserName = registerUser.Username ?? registerUser.Email,
                Email = registerUser.Email ?? registerUser.Username,
                EmailConfirmed = true
            };

            var result = await _userManager.CreateAsync(user, registerUser.Password);
            if (!result.Succeeded)
                return BadRequest(result.Errors);

            if (!string.IsNullOrEmpty(role) && await _roleManager.RoleExistsAsync(role))
            {
                await _userManager.AddToRoleAsync(user, role);
            }

            var savedUser = await _userManager.FindByNameAsync(user.UserName);
            var token = await GenerateJwtToken(savedUser);

            return Ok(new
            {
                Status = "Success",
                Message = "User registered successfully",
                Token = token
            });
        }



        // ------------------ LOGIN ------------------
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginUser loginUser)
        {
            var user = await _userManager.FindByEmailAsync(loginUser.Email);
            if (user == null)
                return Unauthorized("Invalid email or password");

            var result = await _signInManager.CheckPasswordSignInAsync(user, loginUser.Password, false);
            if (!result.Succeeded)
                return Unauthorized("Invalid email or password");

            var token = await GenerateJwtToken(user);

            return Ok(new
            {
                Status = "Success",
                Message = "Login successful",
                Token = token
            });
        }

        // ------------------ DELETE USER ------------------
        //[Authorize(Roles = "Admin")]
        [HttpDelete("delete/{email}")]
        public async Task<IActionResult> DeleteUser(string email)
        {
            if (string.IsNullOrEmpty(email))
                return BadRequest("Email is required.");

            var user = await _userManager.FindByEmailAsync(email);

            if (user == null)
                return NotFound("User not found.");

            var result = await _userManager.DeleteAsync(user);

            if (!result.Succeeded)
                return StatusCode(StatusCodes.Status500InternalServerError, "Failed to delete user.");

            return Ok(new
            {
                Status = "Success",
                Message = $"User with email '{email}' has been deleted successfully."
            });
        }


        // ------------------ HELPER: GENERATE JWT ------------------
        private async Task<string> GenerateJwtToken(IdentityUser user)
        {
            var userRoles = await _userManager.GetRolesAsync(user);

            var authClaims = new List<Claim>
            {
                new Claim(ClaimTypes.Name, user.UserName),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };

            foreach (var role in userRoles)
            {
                authClaims.Add(new Claim(ClaimTypes.Role, role));
            }

            var authSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["JWT:Key"]));

            var token = new JwtSecurityToken(
                issuer: _configuration["JWT:Issuer"],
                audience: _configuration["JWT:Audience"],
                expires: DateTime.Now.AddHours(3),
                claims: authClaims,
                signingCredentials: new SigningCredentials(authSigningKey, SecurityAlgorithms.HmacSha256)
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
