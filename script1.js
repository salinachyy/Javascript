function prompt_function() {
    var person = prompt("Please enter your name", "Salina");
    if (person != null) {
        document.getElementById("demo").innerHTML =
            "Hello " + person + "! How are you today?";
    }
}