let age = +prompt("Введите свой возраст ");
if (age > 0 && age <= 18) {
    alert("Вы ещё молоды, Вам нужно учиться! ");
} else if (age > 18 && age <= 50) {
    alert("Вам нужно работать!");
} else if (age > 50 && age <= 59) {
    alert("Вам скоро на пенсию!");
} else if (age > 59 && age <= 100) {
    alert("Вы пенсионер!")
} else {
    if (isNaN(age)) {
        alert("Вы ввели не число. Пожалуйста введите число")
    }
}




let time = +prompt("Введите время в цифрах");
if (time >= 0 && time <= 4 || time == 24) {
    alert(time + " часа ночи.");
} else if (time >= 5 && time <= 10) {
    alert(time + " часов утра");
} else if (time >= 11 && time <= 17) {
    if (time == 11) {
        alert("11 часов дня!")
    } else if (time == 12) {
        alert("12 часов дня!")
    } else if (time == 13) {
        alert("1 час дня!")
    } else if (time == 14) {
        alert("2 часа дня!")
    } else if (time == 15) {
        alert("3 часа дня!")
    } else if (time == 16) {
        alert("4 часа дня!")
    } else if (time == 17) {
        alert("5 часа дня!")
    }

} else if (time >= 18 && time <= 23) {
    if (time == 18) {
        alert("6 часов вечера!")
    } else if (time == 19) {
        alert("7 часов вечера!")
    } else if (time == 20) {
        alert("8 часов вечера!")
    } else if (time == 21) {
        alert("9 часов вечера!")
    } else if (time == 22) {
        alert("10 часов вечера!")
    } else if (time == 23) {
        alert("11 часов вечера!")
    }
} else if (isNaN(time)) {
    alert("Вы ввели не число. Пожалуйста введите число!")
}




let a = +prompt("Введите первое число");
let b = +prompt("Введите второе число");
let c = +prompt("Введите третье число");

if (a > b && a < c || a < b && a > c) {
    alert("Среднее число " + a);
} else if (b > a && b < c || b < a && b > c) {
    alert("Среднее число " + b);
} else if (c > b && c < a || c < b && c > a) {
    alert("Среднее число " + c);
} else {
    if (isNaN(a)) {
        alert("Не правильно! Введите число.")
    } else if (isNaN(b)) {
        alert("Не правильно! Введите число.")
    } else if (isNaN(c)) {
        alert("Не правильно! Введите число.")
    }
}






