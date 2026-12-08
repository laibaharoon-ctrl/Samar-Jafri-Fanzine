let currentBoard = "";

        // Open the song or scene contribution form.
        function openBoard(type) {
            currentBoard = type;

            const modal = document.getElementById("boardModal");
            const songFields = document.getElementById("songFields");
            const sceneFields = document.getElementById("sceneFields");
            const form = document.getElementById("boardForm");
            const preview = document.getElementById("boardPreview");

            form.reset();
            preview.style.display = "none";
            preview.innerHTML = "";

            if (type === "song") {
                document.getElementById("boardTitle").textContent = "Songs That Stay With Us";
                document.getElementById("boardDescription").textContent =
                    "Tell us which Samar Jafri song is special to you and why you enjoy listening to it.";

                songFields.style.display = "block";
                sceneFields.style.display = "none";
                document.getElementById("songName").required = true;
                document.getElementById("songReason").required = true;
                document.getElementById("dramaName").required = false;
                document.getElementById("sceneDescription").required = false;
            } else {
                document.getElementById("boardTitle").textContent = "A Scene I'll Never Forget";
                document.getElementById("boardDescription").textContent =
                    "Share a memorable scene from one of Samar Jafri's screen performances.";

                songFields.style.display = "none";
                sceneFields.style.display = "block";
                document.getElementById("songName").required = false;
                document.getElementById("songReason").required = false;
                document.getElementById("dramaName").required = true;
                document.getElementById("sceneDescription").required = true;
            }

            modal.classList.add("open");
            document.body.style.overflow = "hidden";
        }

        // Close the contribution form.
        function closeBoard() {
            document.getElementById("boardModal").classList.remove("open");
            document.body.style.overflow = "";
        }

        // Close the form when the dark area outside it is clicked.
        document.getElementById("boardModal").addEventListener("click", function(event) {
            if (event.target === this) {
                closeBoard();
            }
        });

        // Close the form when Escape is pressed.
        document.addEventListener("keydown", function(event) {
            if (event.key === "Escape") {
                closeBoard();
            }
        });

        // Show a preview of the fan's contribution.
        document.getElementById("boardForm").addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("displayName").value.trim() || "A fan";
            const preview = document.getElementById("boardPreview");

            preview.innerHTML = "";

            const heading = document.createElement("strong");
            const details = document.createElement("p");
            const message = document.createElement("p");

            if (currentBoard === "song") {
                const song = document.getElementById("songName").value.trim();
                const reason = document.getElementById("songReason").value.trim();

                if (!song || !reason) return;

                heading.textContent = "Your song contribution";
                details.textContent = name + " · " + song;
                message.textContent = reason;
            } else {
                const drama = document.getElementById("dramaName").value.trim();
                const scene = document.getElementById("sceneDescription").value.trim();
                const reason = document.getElementById("sceneReason").value.trim();

                if (!drama || !scene) return;

                heading.textContent = "Your scene contribution";
                details.textContent = name + " · " + drama;
                message.textContent = scene + (reason ? " Why it stayed with me: " + reason : "");
            }

            preview.append(heading, details, message);
            preview.style.display = "block";
        });

        // Let the user choose one answer for each quiz question.
        const quizQuestions = document.querySelectorAll(".quiz-question");
        let quizCompleted = false;

        quizQuestions.forEach(function(question) {
            const options = question.querySelectorAll(".quiz-option");

            options.forEach(function(option) {
                option.addEventListener("click", function() {
                    if (quizCompleted) return;

                    options.forEach(function(button) {
                        button.classList.remove("selected");
                    });

                    option.classList.add("selected");
                    question.dataset.selected = option.dataset.value;
                });
            });
        });

        // Check the quiz answers and calculate the score.
        document.getElementById("checkQuiz").addEventListener("click", function() {
            if (quizCompleted) return;

            let score = 0;

            quizQuestions.forEach(function(question) {
                const correctAnswer = question.dataset.answer;
                const selectedAnswer = question.dataset.selected;
                const options = question.querySelectorAll(".quiz-option");
                const feedback = question.querySelector(".quiz-feedback");

                options.forEach(function(option) {
                    option.disabled = true;

                    if (option.dataset.value === correctAnswer) {
                        option.classList.add("correct");
                    }

                    if (option.dataset.value === selectedAnswer && selectedAnswer !== correctAnswer) {
                        option.classList.add("incorrect");
                    }
                });

                if (selectedAnswer === correctAnswer) {
                    score++;
                    feedback.textContent = "Correct! Well done!";
                } else if (!selectedAnswer) {
                    feedback.textContent = "You didn't answer this question.";
                } else {
                    feedback.textContent = "Not quite! The correct answer is highlighted above.";
                }
            });

            quizCompleted = true;

            document.getElementById("quizScore").textContent =
                "You scored " + score + " / " + quizQuestions.length + "!";

            if (score === 5) {
                document.getElementById("quizMessage").textContent =
                    "Amazing! You're a true Samar Jafri fan!";
            } else if (score >= 3) {
                document.getElementById("quizMessage").textContent =
                    "Great job! You know quite a bit about Samar. Keep exploring!";
            } else {
                document.getElementById("quizMessage").textContent =
                    "Keep exploring Samar's music and acting career. You can try again!";
            }

            document.getElementById("quizResult").style.display = "block";
        });

        // Reset all answers so the quiz can be played again.
        document.getElementById("resetQuiz").addEventListener("click", function() {
            quizCompleted = false;

            quizQuestions.forEach(function(question) {
                delete question.dataset.selected;

                const options = question.querySelectorAll(".quiz-option");
                const feedback = question.querySelector(".quiz-feedback");

                options.forEach(function(option) {
                    option.disabled = false;
                    option.classList.remove("selected", "correct", "incorrect");
                });

                feedback.textContent = "";
            });

            document.getElementById("quizResult").style.display = "none";
        });
  
