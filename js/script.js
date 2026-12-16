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

        //quiz conditionals
        if (answerList.length === 10) {
            if (Aggressive.length > Precise.length && Aggressive.length > Agile.length && Aggressive.length > Strategic.length) {
                console.log("Sword1");
            }
            else if (Precise.length > Aggressive.length && Precise.length > Agile.length && Precise.length > Strategic.length) {
                console.log("Sword2");
            }
            else if (Agile.length > Aggressive.length && Agile.length > Precise.length && Agile.length > Strategic.length) {
                console.log("Sword3");
                
            }
            else if (Strategic.length > Aggressive.length && Strategic.length > Precise.length && Strategic.length > Agile.length) {
                console.log("Sword4");
                
            }   
        }
    };
});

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