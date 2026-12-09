function showGreeting(){
    let hour = new Date().getHours();
    let message ="";

    if(hour >=5 && hour < 12){
        message = "Good morning sir";
    }

    else if(hour >=12 && hour < 17){
        message = "Good afternoon sir";
    }

    else if(hour >=17 && hour < 21){
        message = "Good evening sir";
    }

    else{
        message = "Good night sir!"
    }

    document.getElementById("greeting").innerText = message;

}

showGreeting();