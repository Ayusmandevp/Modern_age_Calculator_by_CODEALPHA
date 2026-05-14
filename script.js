setInterval(showTime,1000);

function showTime(){

    const now = new Date();

    document.getElementById("currentTime").innerHTML =
        now.toLocaleString();
}



showTime();

window.onload = function(){

    document.getElementById("day").value =
        localStorage.getItem("day");

    document.getElementById("month").value =
        localStorage.getItem("month");

    document.getElementById("year").value =
        localStorage.getItem("year");
}




document.addEventListener("keydown",function(event){

    if(event.key === "Enter"){
        calculateAge();
    }
});

function calculateAge(){

    const day =
        parseInt(document.getElementById("day").value);

    const month =
        parseInt(document.getElementById("month").value);

    const year =
        parseInt(document.getElementById("year").value);

    const error =
        document.getElementById("error");

    error.innerHTML = "";

    if(!day || !month || !year){

        error.innerHTML =
            "Please fill all required fields!";
        return;
    }

    const birthDate = new Date(
        year,
        month - 1,
        day
    );

    const today = new Date();

    if(
        birthDate.getDate() !== day ||
        birthDate.getMonth() !== month - 1 ||
        birthDate.getFullYear() !== year
    ){

        error.innerHTML = "Invalid Date!";
        return;
    }

    if(birthDate > today){

        error.innerHTML =
            "Birth date cannot be in future!";
        return;
    }

    let years =
        today.getFullYear() -
        birthDate.getFullYear();

    let months =
        today.getMonth() -
        birthDate.getMonth();

    let days =
        today.getDate() -
        birthDate.getDate();

    if(days < 0){

        months--;

        const previousMonthDays =
            new Date(
                today.getFullYear(),
                today.getMonth(),
                0
            ).getDate();

        days += previousMonthDays;
    }

    if(months < 0){

        years--;
        months += 12;
    }

    document.getElementById("years").innerHTML =
        years;

    document.getElementById("months").innerHTML =
        months;

    document.getElementById("days").innerHTML =
        days;

    const totalMilliseconds =
        today - birthDate;

    const totalDays =
        Math.floor(
            totalMilliseconds /
            (1000*60*60*24)
        );

    const totalHours =
        Math.floor(
            totalMilliseconds /
            (1000*60*60)
        );

    const totalMinutes =
        Math.floor(
            totalMilliseconds /
            (1000*60)
        );

    const totalSeconds =
        Math.floor(
            totalMilliseconds / 1000
        );

    document.getElementById("totalDays").innerHTML =
        totalDays;

    document.getElementById("hoursLived").innerHTML =
        totalHours;

    document.getElementById("minutesLived").innerHTML =
        totalMinutes;

    document.getElementById("secondsLived").innerHTML =
        totalSeconds;

    const weekdays = [
        "Sunday","Monday","Tuesday",
        "Wednesday","Thursday",
        "Friday","Saturday"
    ];

    document.getElementById("birthDay").innerHTML =
        weekdays[birthDate.getDay()];

    document.getElementById("zodiac").innerHTML =
        getZodiac(day,month);

    let nextBirthday = new Date(
        today.getFullYear(),
        month - 1,
        day
    );

    if(nextBirthday < today){

        nextBirthday.setFullYear(
            today.getFullYear() + 1
        );
    }

    const diff =
        Math.ceil(
            (nextBirthday - today) /
            (1000*60*60*24)
        );

    document.getElementById("birthday").innerHTML =
        diff + " days";

    const marsAge =
        (years / 1.88).toFixed(1);

    document.getElementById("marsAge").innerHTML =
        marsAge + " years";

    const progress =
        (years / 100) * 100;

    document.getElementById("progress").style.width =
        progress + "%";

    localStorage.setItem("day",day);
    localStorage.setItem("month",month);
    localStorage.setItem("year",year);

    if(days === 0 && months === 0){

        alert("🎉 Happy Birthday!");
    }
}



function getZodiac(day,month){

    const zodiacSigns = [

        ["Capricorn",19],
        ["Aquarius",18],
        ["Pisces",20],
        ["Aries",19],
        ["Taurus",20],
        ["Gemini",20],
        ["Cancer",22],
        ["Leo",22],
        ["Virgo",22],
        ["Libra",22],
        ["Scorpio",21],
        ["Sagittarius",21],
        ["Capricorn",31]

    ];

    if(day > zodiacSigns[month - 1][1]){

        return zodiacSigns[month][0];
    }

    return zodiacSigns[month - 1][0];
}


function toggleTheme(){

    document.body.classList.toggle("light-mode");
}