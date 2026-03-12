// quizStore.js
// Zustand sert à gérer un état global

import { create } from "zustand";

const useQuizStore = create((set, get) => ({

  // objet contenant les ratings
  // exemple : {1:5 , 2:3}
  ratings: {},


  // -------------------------
  // ajouter rating pour une question
  // -------------------------
  addRating: (questionId, value) => {

    set((state) => ({
      ratings: {
        ...state.ratings,
        [questionId]: value
      }
    }));

  },


  // -------------------------
  // calculer moyenne des ratings
  // -------------------------
  averageRating: () => {

    const values = Object.values(get().ratings);

    if (values.length === 0) return 0;

    const total = values.reduce((a, b) => a + b, 0);

    return total / values.length;
  }

}));

export default useQuizStore;