import api from "./api";

export const getBooks = async () => {
  const response = await api.get("/books");
  return response.data;
};

export const getBookByISBN = async (isbn) => {
  const response = await api.get(`/books/${isbn}`);
  return response.data;
};

export const addBookService = async (book) => {
  const response = await api.post("/books", book);
  return response.data;
};

export const updateBookService = async (book) => {
  const response = await api.put("/books", book);
  return response.data;
};

export const deleteBookService = async (isbn) => {
  const response = await api.delete(`/books/${isbn}`);
  return response.data;
};
