// =========================
// QUIZ SYSTEM
// =========================

const answers =
document.querySelectorAll(".answer");

let score = 0;

// Click Answers

answers.forEach((answer) => {

    answer.addEventListener("click", () => {

        const parent =
        answer.parentElement;

        const buttons =
        parent.querySelectorAll(".answer");

        // Prevent Multiple Answers

        buttons.forEach((btn) => {

            btn.disabled = true;
        });

        // Correct Answer

        if(answer.classList.contains("correct")){

            answer.classList.add(
                "correct-selected"
            );

            score++;
        }

        // Wrong Answer

        else{

            answer.classList.add(
                "wrong-selected"
            );

            // Show Correct Answer

            buttons.forEach((btn) => {

                if(btn.classList.contains("correct")){

                    btn.classList.add(
                        "correct-selected"
                    );
                }

            });

        }

    });

});

// Submit Quiz

const submitQuiz =
document.getElementById("submit-quiz");

const scoreResult =
document.getElementById("score-result");

submitQuiz.addEventListener("click", () => {

    scoreResult.innerHTML =
    `Your Score: ${score} / 10`;

    // Save Score

    localStorage.setItem(
        "htmlCssQuizScore",
        score
    );

    // Result Message

    if(score >= 8){

        scoreResult.innerHTML +=
        "<br>Excellent Work 🎉";
    }

    else if(score >= 5){

        scoreResult.innerHTML +=
        "<br>Good Job 👍";
    }

    else{

        scoreResult.innerHTML +=
        "<br>Keep Practicing 💪";
    }

});



