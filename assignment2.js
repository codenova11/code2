// Task 1 Display Dates
function displaydate() {
   var selected = document.querySelector('input[name="date_format"]:checked');

    if (!selected) {
        document.getElementById("date_output").innerHTML = "Please select a date format.";
        return;
    }

    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var yyyy = today.getFullYear();

    var result = "";

    if (selected.value === "mm-dd-yyyy") result = mm + "-" + dd + "-" + yyyy;
    else if (selected.value === "mm/dd/yyyy") result = mm + "/" + dd + "/" + yyyy;
    else if (selected.value === "dd-mm-yyyy") result = dd + "-" + mm + "-" + yyyy;
    else result = dd + "/" + mm + "/" + yyyy;

    document.getElementById("date-output").innerText = "Current Date: " + result;
}


// Task 2 show cities
function showCities() {
    var country = document.getElementById("country").value;
    var cityDropdown = document.getElementById("city");

  
    cityDropdown.innerHTML = '<option value="">-- Select City --</option>';

    var cities = [];

    if (country === "india") {
        cities = ["Mumbai", "Nashik", "Pune"];
    } 
    else if (country === "usa") {
        cities = ["New York", "Chicago", "Los Angeles"];
    } 
    else if (country === "uk") {
        cities = ["London", "Manchester", "Liverpool"];
    }

    cities.forEach(function(city) {
        var option = document.createElement("option");
        option.text = city;
        option.value = city;
        cityDropdown.appendChild(option);
    });

    document.getElementById("city-output").innerHTML = "";
}

function displayCity() {
    var city = document.getElementById("city").value;

    if (city === "") {
        document.getElementById("city-output").innerHTML = "Please select a city.";
    } else {
        document.getElementById("city-output").innerHTML = "Selected City: " + city;
    }
}

// Task 3 count the number of colour selected
function countcolors () {
    var boxes=document.querySelectorAll(".color-checkbox");
    var count=0;
    for (var i=0;i<boxes.length;i++){
        if(boxes[i].checked) {
            count++
        }
    }

    if(count===0)
    {
        document.getElementById("color-output").innerHTML="Please Select at least one color.";
    }
    else{
        document.getElementById("color-output").innerHTML="Total Selected Colors: "+ count;
    }
}

// Task 4 Delete Row
function deleterow(btn) {

    if (confirm("Are you sure you want to delete this row?")) {
        var row = btn.parentNode.parentNode;
        row.remove();
    }
}
