function validateform(){
    let a=document.forms["myform"]["name"].value;
         if(a=="")
        {
            alert("Name must be filled out.");
            return false;
        }

        let b=document.forms["myform"]["email"].value;
         if(b=="")
        {
            alert("Email must be filled out.");
            return false;
        }
        let c=document.forms["myform"]["phone"].value;
        if(c=="")
        {
            alert("Phone Number must be filled out.");
            return false;
        }

        let d=document.forms["myform"]["pwd"].value;
         if(d=="")
        {
            alert("Password must be filled out.");
            return false;
        }
}