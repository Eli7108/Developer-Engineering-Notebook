document.addEventListener("DOMContentLoaded", function() {
    //Displays the current date and time
    const d = new Date();
    let text = d.toString();
    document.getElementById("date").innerHTML = text;

    //Adds an event listener to the filter button
    document.querySelectorAll(".filterButton").forEach(button => {
        button.addEventListener('click', () => {
          const content = button.nextElementSibling;
          document.querySelectorAll(".filterContent").forEach(drop => {
            if (drop !== content) drop.style.display = 'none';
          });
          content.style.display = content.style.display === 'block' ? 'none' : 'block';
        });
    });

    //Selects all filter buttons and the boxes
    const filterButtons = document.querySelectorAll(".filterContent button");
    const sections = document.querySelectorAll("section");

    //Adds click event listeners to each filter
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.id; // Get the category from the button's ID

            //Loops through all boxes and toggle their visibility
            sections.forEach(box => {
                if (category === 'all' || box.dataset.category === category) {
                    box.style.display = 'block';
                } else {
                    box.style.display = 'none';
                }
            });
        });
    });

    document.querySelectorAll(".quizButton").forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            document.querySelectorAll(".question-container").forEach(drop => {
                if (drop !== content) drop.style.display = 'none';
            });
            content.style.display = content.style.display === 'block' ? 'none' : 'block';
            button.style.display = 'none'; // Hide the button after clicking
        });
    });
    
    document.querySelectorAll(".option-button").forEach(button => {
        button.addEventListener('click', function () {
            const value = button.id;
            addToList(value);
        });
    });

    const nextButton1 = document.getElementById('next1');
    const backButton1 = document.getElementById('back1');
    const nextButton2 = document.getElementById('next2');
    const backButton2 = document.getElementById('back2');
    const nextButton3 = document.getElementById('next3');
    const backButton3 = document.getElementById('back3');
    const nextButton4 = document.getElementById('next4');
    const backButton4 = document.getElementById('back4');
    const nextButton5 = document.getElementById('next5');
    const backButton5 = document.getElementById('back5');
    const nextButton6 = document.getElementById('next6');
    const backButton6 = document.getElementById('back6');
    const nextButton7 = document.getElementById('next7');
    const backButton7 = document.getElementById('back7');
    const nextButton8 = document.getElementById('next8');
    const backButton8 = document.getElementById('back8');
    const nextButton9 = document.getElementById('next9');
    const backButton9 = document.getElementById('back9');

    nextButton1.addEventListener('click', function () {
        document.getElementById('question1-container').style.display = 'none';
        document.getElementById('question2-container').style.display = 'block';
    });

    nextButton2.addEventListener('click', function () {
        document.getElementById('question2-container').style.display = 'none';
        document.getElementById('question3-container').style.display = 'block';
    });

    nextButton3.addEventListener('click', function () {
        document.getElementById('question3-container').style.display = 'none';
        document.getElementById('question4-container').style.display = 'block';
    });

    nextButton4.addEventListener('click', function () {
        document.getElementById('question4-container').style.display = 'none';
        document.getElementById('question5-container').style.display = 'block';
    });

    nextButton5.addEventListener('click', function () {
        document.getElementById('question5-container').style.display = 'none';
        document.getElementById('question6-container').style.display = 'block';
    });

    nextButton6.addEventListener('click', function () {
        document.getElementById('question6-container').style.display = 'none';
        document.getElementById('question7-container').style.display = 'block';
    });

    nextButton7.addEventListener('click', function () {
        document.getElementById('question7-container').style.display = 'none';
        document.getElementById('question8-container').style.display = 'block';
    });

    nextButton8.addEventListener('click', function () {
        document.getElementById('question8-container').style.display = 'none';
        document.getElementById('question9-container').style.display = 'block';
    });

    nextButton9.addEventListener('click', function () {
        document.getElementById('question9-container').style.display = 'none';
        document.getElementById('question10-container').style.display = 'block';
    });

    backButton1.addEventListener('click', function () {
        document.getElementById('question1-container').style.display = 'block';
        document.getElementById('question2-container').style.display = 'none';
    });

    backButton2.addEventListener('click', function () {
        document.getElementById('question2-container').style.display = 'block';
        document.getElementById('question3-container').style.display = 'none';
    });

    backButton3.addEventListener('click', function () {
        document.getElementById('question3-container').style.display = 'block';
        document.getElementById('question4-container').style.display = 'none';
    });

    backButton4.addEventListener('click', function () {
        document.getElementById('question4-container').style.display = 'block';
        document.getElementById('question5-container').style.display = 'none';
    });

    backButton5.addEventListener('click', function () {
        document.getElementById('question5-container').style.display = 'block';
        document.getElementById('question6-container').style.display = 'none';
    });

    backButton6.addEventListener('click', function () {
        document.getElementById('question6-container').style.display = 'block';
        document.getElementById('question7-container').style.display = 'none';
    });

    backButton7.addEventListener('click', function () {
        document.getElementById('question7-container').style.display = 'block';
        document.getElementById('question8-container').style.display = 'none';
    });

    backButton8.addEventListener('click', function () { 
        document.getElementById('question8-container').style.display = 'block';
        document.getElementById('question9-container').style.display = 'none';
    });

    backButton9.addEventListener('click', function () {
        document.getElementById('question9-container').style.display = 'block';
        document.getElementById('question10-container').style.display = 'none';
    });
});

var Aggressive = [];
var Precise = [];
var Agile = [];
var Strategic = [];
var answerList = [];

function addToList(value) {
    
    if (value === "A") {
        Aggressive.push(value);
        answerList.push(value);
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "B") {
        Precise.push(value);
        answerList.push(value);
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "C") {
        Agile.push(value);
        answerList.push(value);
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "D") {
        Strategic.push(value);
        answerList.push(value);
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "AB") {
        Aggressive.push("A");
        Precise.push("B");
        answerList.push("AB");
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "AC") {
        Aggressive.push("A");
        Agile.push("C");
        answerList.push("AC");
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "AD") {
        Aggressive.push("A");
        Strategic.push("D");
        answerList.push("AD");
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "BC") {
        Precise.push("B");
        Agile.push("C");
        answerList.push("BC");
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "BD") {
        Precise.push("B");
        Strategic.push("D");
        answerList.push("BD");
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    } else if (value === "CD") {
        Agile.push("C");
        Strategic.push("D");
        answerList.push("CD");
        console.log("Aggressive:", Aggressive.length);
        console.log("Precise:", Precise.length);
        console.log("Agile:", Agile.length);
        console.log("Strategic:", Strategic.length);
    }
    console.log("Answer List:", answerList);

    const swordName = document.getElementById('swordName');

    //quiz conditionals
    if (Aggressive.length == 10) {
        console.log("Sword1");
        swordName.textContent = "Sword1";
    }
    else if (Aggressive.length < 10 && Aggressive.length >= 7) {
        if (Precise.length < 4 && Precise.length >= 2) {
            console.log("Sword2");
            swordName.textContent = "Sword2";
        }
        else if (Agile.length < 4 && Agile.length >= 2) {
            console.log("Sword3");
            swordName.textContent = "Sword3";
        }
        else if (Strategic.length < 4 && Strategic.length >= 2) {
            console.log("Sword4");
            swordName.textContent = "Sword4";
        }
    }
    else if (Aggressive.length < 7 && Aggressive.length >= 4) {
        if (Precise.length < 7 && Precise.length >= 3) {
            console.log("Sword5");
            swordName.textContent = "Sword5";
        }
        else if (Agile.length < 7 && Agile.length >= 3) {
            console.log("Sword6");
            swordName.textContent = "Sword6";
        }
        else if (Strategic.length < 7 && Strategic.length >= 3) {
            console.log("Sword7");
            swordName.textContent = "Sword7";
        }
    }
    else if (Precise.length == 10) {
        console.log("Sword8");
        swordName.textContent = "Sword8";
    }
    else if (Precise.length < 10 && Precise.length >= 7) {
        if (Aggressive.length < 4 && Aggressive.length >= 2) {
            console.log("Sword9");
            swordName.textContent = "Sword9";
        }
        else if (Agile.length < 4 && Agile.length >= 2) {
            console.log("Sword10");
            swordName.textContent = "Sword10";
        }
        else if (Strategic.length < 4 && Strategic.length >= 2) {
            console.log("Sword11");
            swordName.textContent = "Sword11";
        }
    }
    else if (Precise.length < 7 && Precise.length >= 4) {
        if (Aggressive.length < 7 && Aggressive.length >= 3) {
            console.log("Sword12");
            swordName.textContent = "Sword12";
        }
        else if (Agile.length < 7 && Agile.length >= 3) {
            console.log("Sword13");
            swordName.textContent = "Sword13";
        }
        else if (Strategic.length < 7 && Strategic.length >= 3) {
            console.log("Sword14");
            swordName.textContent = "Sword14";
        }
    }
    else if (Agile.length == 10) {
        console.log("Sword15");
        swordName.textContent = "Sword15";
    }
    else if (Agile.length < 10 && Agile.length >= 7) {
        if (Precise.length < 4 && Precise.length >= 2) {
            console.log("Sword16");
            swordName.textContent = "Sword16";
        }
        else if (Aggressive.length < 4 && Aggressive.length >= 2) {
            console.log("Sword17");
            document.getElementById('swordName').textContent = "Sword17";
        }
        else if (Strategic.length < 4 && Strategic.length >= 2) {
            console.log("Sword18");
            document.getElementById('swordName').textContent = "Sword18";
        }
    }
    else if (Agile.length < 7 && Agile.length >= 4) {
        if (Precise.length < 7 && Precise.length >= 3) {
            console.log("Sword19");
            document.getElementById('swordName').textContent = "Sword19";
        }
        else if (Aggressive.length < 7 && Aggressive.length >= 3) {
            console.log("Sword20");
            document.getElementById('swordName').textContent = "Sword20";
        }
        else if (Strategic.length < 7 && Strategic.length >= 3) {
            console.log("Sword21");
            document.getElementById('swordName').textContent = "Sword21";
        }
    }
    else if (Strategic.length == 10) {
        console.log("Sword22");
        document.getElementById('swordName').textContent = "Sword22";
    }
    else if (Strategic.length < 10 && Strategic.length >= 7) {
        if (Precise.length < 4 && Precise.length >= 2) {
            console.log("Sword23");
            document.getElementById('swordName').textContent = "Sword23";
        }
        else if (Agile.length < 4 && Agile.length >= 2) {
            console.log("Sword24");
            document.getElementById('swordName').textContent = "Sword24";
        }
        else if (Aggressive.length < 4 && Aggressive.length >= 2) {
            console.log("Sword25");
            document.getElementById('swordName').textContent = "Sword25";
        }
    }
    else if (Strategic.length < 7 && Strategic.length >= 4) {
        if (Precise.length < 7 && Precise.length >= 3) {
            console.log("Sword26");
            document.getElementById('swordName').textContent = "Sword26";
        }
        else if (Agile.length < 7 && Agile.length >= 3) {
            console.log("Sword27");
            document.getElementById('swordName').textContent = "Sword27";
        }
        else if (Aggressive.length < 7 && Aggressive.length >= 3) {
            console.log("Sword28");
            document.getElementById('swordName').textContent = "Sword28";
        }
    }
};

function darkModeToggle() {
    var body = document.body;
    body.classList.toggle("darkModeBody");

    var sections = document.querySelectorAll("section");
    sections.forEach(function(section) {
        section.classList.toggle("darkModeSection");
    });

    var header = document.querySelector("header");
    header.classList.toggle("darkModeHeader");

    var navigation = document.querySelector("nav");
    navigation.classList.toggle("darkModeNav");

    var pageLinks = document.querySelectorAll("a");
    pageLinks.forEach(function(link) {
        link.classList.toggle("darkModeLink");
    });

    var buttons = document.querySelectorAll("button");
    buttons.forEach(function(button) {
        button.classList.toggle("darkModeButton");
    });

    var tables = document.querySelectorAll("table");
    tables.forEach(function(table) {
        table.classList.toggle("darkModeTable");
    });
};