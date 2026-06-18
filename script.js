function show_confirm()
{
    var r=confirm("Click a Button");
    if(r==true)
    {
        // document.write("You clicked Ok!");
        document.getElementById("demo1").innerHTML=
        "Hello " + r + "! You clciked Ok!";
    }
    else
    {
        // document.write("You Clicked Cancel!");
        document.getElementById("demo1").innerHTML=
        "Hello " + r + "! You clciked Cancel!";
    }
}