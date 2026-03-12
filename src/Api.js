import axios from "axios";

const API_URL = "http://localhost:3000/questions";


// GET : récupérer tous les questions
export const getQuestions = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    alert("Erreur lors du chargement des questions");
  }
};


// GET : récupérer un question par id
export const getQuestionById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    alert("Erreur lors du chargement du question");
  }
};


// POST : ajouter un question
export const addQuestion = async (question) => {
  try {
    const response = await axios.post(API_URL, question);
    return response.data;
  } catch (error) {
    alert("Erreur lors de l'ajout du question");
  }
};


// PUT : modifier un question
export const updateQuestion = async (id, question) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, question);
    return response.data;
  } catch (error) {
    alert("Erreur lors de la modification");
  }
};


// DELETE : supprimer un question
export const deleteQuestion = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    alert("Erreur lors de la suppression");
  }
};