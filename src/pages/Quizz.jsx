import React, { useEffect, useState } from "react";
import { getQuestions } from "../Api";
import useQuizStore from "../store/quizStore";

function Quiz() {

  // ----------------------------
  // stocker les questions
  // ----------------------------
  const [questions, setQuestions] = useState([]);

  // index question actuelle
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // réponse sélectionnée
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // score du quiz
  const [score, setScore] = useState(0);

  // afficher résultat final
  const [showResult, setShowResult] = useState(false);


  // récupérer fonctions Zustand
  const addRating = useQuizStore((state) => state.addRating);
  const averageRating = useQuizStore((state) => state.averageRating);


  // ----------------------------
  // charger questions au démarrage
  // ----------------------------
  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    const data = await getQuestions();
    setQuestions(data);
  };


  // si pas de données
  if (questions.length === 0) {
    return <p>Loading...</p>;
  }


  // question actuelle
  const question = questions[currentQuestion];


  // ----------------------------
  // choisir réponse
  // ----------------------------
  const handleAnswer = (index) => {

    setSelectedAnswer(index);

    if (index === question.correctAnswer) {
      setScore(score + 1);
    }

  };


  // ----------------------------
  // question suivante
  // ----------------------------
  const handleNext = () => {

    setSelectedAnswer(null);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    }
    else {
      setShowResult(true);
    }

  };


  // ----------------------------
  // recommencer quiz
  // ----------------------------
  const handleRetake = () => {

    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);

  };


  // ----------------------------
  // afficher résultat final
  // ----------------------------
  if (showResult) {

    return (

      <div>

        <h2>Your score : {score} / {questions.length}</h2>

        {/* moyenne des ratings */}
        <p>Average Rating : {averageRating()}</p>

        {score < questions.length && (
          <button onClick={handleRetake}>
            Retake
          </button>
        )}

      </div>

    );
  }


  return (

    <div>

      <h2>{question.question}</h2>


      {/* afficher options */}
      {question.options.map((option, index) => {

        let color = "";

        if (selectedAnswer !== null) {

          if (index === question.correctAnswer)
            color = "green";

          else if (index === selectedAnswer)
            color = "red";
        }

        return (

          <button
            key={index}
            onClick={() => handleAnswer(index)}
            style={{ backgroundColor: color }}
          >

            {option}

          </button>

        );

      })}


      {/* bouton next */}
      {selectedAnswer !== null && (
        <button onClick={handleNext}>
          Next
        </button>
      )}


      {/* rating */}
      <div>

        <p>Rate this question :</p>

        {[1, 2, 3, 4, 5].map((r) => (

          <button
            key={r}
            onClick={() => addRating(question.id, r)}
          >
            {r}
          </button>

        ))}

      </div>

    </div>

  );

}

export default Quiz;