function calculate() {
    let inputDate = document.getElementById("birthday-date").value;
    let result = document.getElementById("birthday-result");


    let birthDate = new Date(inputDate);
    let today = new Date();

    const currentBirthday = birthDate.getDate() === today.getDate() && birthDate.getMonth() === today.getMonth();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }


    let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (today > nextBirthday) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    let nextBirthdayDay = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));


    let daysPast = new Date(nextBirthday.getFullYear() - 1, birthDate.getMonth(), birthDate.getDate());
    let previousBirthdayDay = Math.floor((today - daysPast) / (1000 * 60 * 60 * 24));

    if (!inputDate) {
        result.innerHTML = "❌ Please Your are Birthday date!";
        return;
    } else if (currentBirthday) {
        result.innerHTML = `<h1 style='color: #B9FF66;'>🎉 Happy Birthday to You! 🎂</h1>
        <b>Your are Exact Age:</b><br>
        ${years} Years, ${months} Months, ${days} Days<br><br>`;
    } else {
        result.innerHTML = `
        <b>Your are Exact Age:</b><br>
        ${years} Years, ${months} Months, ${days} Days<br><br>
        Next Birthday: <b>${nextBirthdayDay}</b> days remaining<br>
        Previous Birthday: <b>${previousBirthdayDay}</b> days ago
    `;
    }
}

