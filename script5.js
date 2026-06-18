function prompt_function()
{
    var person=prompt("What is your name?","Salina");

if(person!=null)
{
    document.getElementById("demo1").innerHTML="Hello "+person+" "+",how are you today?";
}
}