import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getQuestions, addQuestion } from "../Api";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


// -----------------------
// Schema validation Zod
// -----------------------
const schema = z.object({

  question: z.string().min(1, "Question obligatoire"),

  option1: z.string().min(1),
  option2: z.string().min(1),
  option3: z.string().min(1),

  correctAnswer: z.number().min(0).max(2),

  subject: z.string()

});

function AddQuizz() {

  // récupérer sujets existants
  const [subjects, setSubjects] = useState([]);


  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  });


  // charger sujets
  useEffect(() => {
    loadSubjects();
  }, []);


  const loadSubjects = async () => {

    const data = await getQuestions();

    // supprimer doublons
    const uniqueSubjects = [...new Set(data.map(q => q.subject))];

    setSubjects(uniqueSubjects);

  };


  // soumission formulaire
  const onSubmit = async (data) => {

    const newQuestion = {

      question: data.question,

      options: [
        data.option1,
        data.option2,
        data.option3
      ],

      correctAnswer: data.correctAnswer,

      subject: data.subject

    };

    await addQuestion(newQuestion);

    alert("Question ajoutée");

  };


  return (

    <form onSubmit={handleSubmit(onSubmit)}>

      <h2>Add Question</h2>

      <input placeholder="Question"
        {...register("question")}
      />
      <p>{errors.question?.message}</p>


      <input placeholder="Option 1"
        {...register("option1")}
      />

      <input placeholder="Option 2"
        {...register("option2")}
      />

      <input placeholder="Option 3"
        {...register("option3")}
      />


      <input
        type="number"
        placeholder="Correct Answer (0-2)"
        {...register("correctAnswer", { valueAsNumber: true })}
      />


      {/* liste déroulante subjects */}
      <select {...register("subject")}>

        {subjects.map((sub, index) => (
          <option key={index} value={sub}>
            {sub}
          </option>
        ))}

      </select>


      <button type="submit">
        Add Question
      </button>

    </form>

  );

}

export default AddQuizz;