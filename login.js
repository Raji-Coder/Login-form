function login()
{
	var user=document.getElementById("username").value;
	var pass=document.getElementById("password").value;
	
	if(user==="admin" && pass==="1234")
	{
		alert("Successfully Login");
		window.location.href="https://github.com/Raji-Coder/Resume";
	}
	else{
		alert("Invalid Username and Password");
	}
}
		