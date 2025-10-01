var questions = [
    {
        title: 'What is Html',
        options: ['programing language', 'markup language', 'scripting language', 'None of these'],
        correctOption: 'markup language'
    },
    {
        title: 'What is CSS?',
        options: ['Programming language', 'Markup language', 'Scripting language', 'Style sheet language'],
        correctOption: 'Style sheet language'
    },
    {
        title: 'What is Javascript',
        options: ['programing language', 'markup language', 'scripting language', 'None of these'],
        correctOption: 'scripting language'
    },
    {
        title: 'Which language is used for web apps?',
        options: ['Python', 'JavaScript', 'C++', 'Java'],
        correctOption: 'JavaScript'
    },
    {
        title: 'Inside which HTML element do we put the JavaScript?',
        options: ['<js>', '<script>', '<javascript>', '<code>'],
        correctOption: '<script>'
    },
    {
        title: 'Which HTML attribute is used to define inline styles?',
        options: ['class', 'style', 'font', 'styles'],
        correctOption: 'style'
    }
];



var currentquestion = 0;
var score = 0;

function startquiz(){
    alert('Started');
    renderquestion();
}

function next(){
    checkanswer();
    currentquestion++; 
    if (currentquestion < questions.length) {
        renderquestion();
    }
   


else {
       
        var quizContainer = document.getElementById('quizcontainer');
        quizContainer.className = 'hide';

        var resultContainer = document.getElementById('resultcontainer');
        resultContainer.className = '';

        var percentage = (score / questions.length) * 100;

        var resultScore = document.getElementById('getresult');
        resultScore.innerHTML = "Your Score is : " + percentage + "%";
}
}

function checkanswer(){
    var inputvalue = document.getElementsByName('quiz');
    for (var i = 0; i < inputvalue.length; i++) {
        if (inputvalue[i].checked) {
            if (inputvalue[i].value == questions[currentquestion].correctOption) {
                score++;
            }
            break;
        }
    }
}

function renderquestion(){
    var quizcontainer = document.getElementById('quizcontainer');
    quizcontainer.className = '';

    var startbtn = document.getElementById('startbtn')
    startbtn.className = 'hide'

    var title = document.getElementById('title');
    title.innerHTML = questions[currentquestion].title;

    var optionElement = document.getElementById('option');
    optionElement.innerHTML = '';

    var options = questions[currentquestion].options;
     // console.log(options)

    for (var i = 0; i < options.length; i++) {
        var inputElement = document.createElement('input');
        inputElement.type = 'radio';
        inputElement.name = 'quiz';
        inputElement.value = options[i];

        var linebreak = document.createElement('br');

        optionElement.insertBefore(linebreak, optionElement.lastChildChild);
       
        inputElement.value=options[i]
        optionElement.append(inputElement)
        optionElement.append(options[i])
    }
}




function restart() {
    currentquestion = 0; 
    score = 0;            

    var resultContainer = document.getElementById('resultcontainer');
    resultContainer.className = 'hide';

    var quizcontainer = document.getElementById('quizcontainer');
    quizcontainer.className = '';


    renderquestion();
}
