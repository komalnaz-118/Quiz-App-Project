import axios from 'axios';
import { useState } from 'react'
import Options from './options';

export const QuizApp = () => {
    const [quizStart, setQuizStart] = useState(false);
    const [questions, setQuestion] = useState([]);
    const [currentIndexNumber, setCurrentIndexNumber] = useState(0);
    const [answers, setAnswers] = useState({});
    const [quizFinished, setQuizFinished] = useState(false);
    const [score, setScore] = useState(0);
    const [shuffledOptions, setShuffledOptions] = useState([]);
    const [loading, setLoading] = useState(false);

    function shuffleArray(array) {
        return [...array].sort(() => Math.random() -0.5);
    }

    function start() {
        getQuestions()
        setQuizStart(true);
    }

    async function getQuestions() {
        try {
            setLoading(true);

            const response = await axios.get("https://the-trivia-api.com/api/questions")
            setQuestion(response.data);

            const firstQuestion = response.data[0]
            setShuffledOptions(
                shuffleArray([
                    firstQuestion.correctAnswer,
                    ...firstQuestion.incorrectAnswers,
                ])
            );

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false);
        }
    }

    function calculateScore() {
        let finalScore = 0;
        for (let i = 0; i < questions.length; i++) {
            if (answers[i] === questions[i].correctAnswer) {
                finalScore += 1;
            }
        }
        setScore(finalScore);
    }

    function updateOptions(index) {
        const q = questions[index];
        if (!q) return;

        setShuffledOptions(
            shuffleArray([
                q.correctAnswer,
                ...q.incorrectAnswers,
            ])
        );
    }

    function next() {
        if (questions.length - 1 > currentIndexNumber) {
            const newIndex = currentIndexNumber + 1;
            setCurrentIndexNumber(newIndex);
            updateOptions(newIndex);
        } else {
            calculateScore();
            setQuizFinished(true);
        }
    }

    function previous() {
        if (currentIndexNumber > 0) {
            const newIndex = currentIndexNumber - 1;
            setCurrentIndexNumber(newIndex);
            updateOptions(newIndex);
        }
    }

    function retryQuiz() {
        setQuizStart(false);
        setQuizFinished(false);
        setCurrentIndexNumber(0);
        setAnswers({});
        setScore(0);
        setQuestion([]);
        setShuffledOptions([]);
    }

    return (
        <div className='quiz-app'>
            {!quizStart && <button className='start-btn' onClick={start}>Quiz Start</button>}

            {loading && (
                <div className='loader-img'>
                <img src="https://beyondborders.dtu.dk/_layouts/15/DTU.SP.BB/Design/images/orange_circles.gif" alt="loading-img"/> 
                </div>
                )}

            {quizStart && !quizFinished && questions.length > 0 && (
                <div className='quiz-card'>
                    <h3 className='question-count'>Question {currentIndexNumber + 1}</h3>
                    <p className='question-text'>{questions[currentIndexNumber].question}</p>

                    <Options
                        options={shuffledOptions}
                        currentIndexNumber={currentIndexNumber}
                        answers={answers}
                        setAnswers={setAnswers}
                        
                    />
                    <div className='nav-btns'>
                    {currentIndexNumber > 0 && <button className='nav-btn' onClick={previous}>Previous</button>}

                    <button className='nav-btn primary'
                        onClick={next}
                        disabled={!answers[currentIndexNumber]}
                    >
                        {currentIndexNumber === questions.length - 1 ? "Finish" : "Next"}
                    </button>
                </div>

                </div>
            )}

            {quizFinished && (
                <div className='quiz-card result'>
                    <h2>Quiz Finished!</h2>
                    <p className='score-text'>Your Score: {score} / {questions.length}</p>
                    <p>
                        {score / questions.length * 100 > 80
                            ? "🎉 Excellent!"
                            : score / questions.length * 100 >= 50
                                ? "👍 Good Effort! "
                                : "👎 Try Again! "}
                    </p>

                    <button className='retry-btn' onClick={retryQuiz}>Retry</button>
                </div>
            )}
        </div>
    );
}