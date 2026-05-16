import { toast } from "react-toastify";
import { bookActions } from "./bookSlice";
import {
  addBookService,
  deleteBookService,
  getBookByISBN,
  getBooks,
  updateBookService,
} from "../api/bookService";

export const fetchBooks = () => {
  return async (dispatch) => {
    try {
      dispatch(bookActions.setLoading(true));
      const response = await getBooks();
      console.log(response);
      dispatch(bookActions.setBooks(response.data || []));
      toast.success("Books Retrieved Successfully");
    } catch (error) {
      dispatch(
        bookActions.setError(
          error.response?.data?.message || "Failed to fetch books",
        ),
      );
    } finally {
      dispatch(bookActions.setLoading(false));
    }
  };
};

export const searchBookByISBN = (isbn) => {
  return async (dispatch) => {
    try {
      dispatch(bookActions.setLoading(true));
      const response = await getBookByISBN(isbn);
      dispatch(bookActions.setBooks([response.data]));
      toast.success("Book Found Successfully");
    } catch (error) {
      dispatch(fetchBooks());
      dispatch(
        bookActions.setError(error.response?.data?.message || "Book Not Found"),
      );

      toast.error("Book Not Found");
    } finally {
      dispatch(bookActions.setLoading(false));
    }
  };
};

export const addBook = (book) => {
  return async (dispatch) => {
    try {
      await addBookService(book);
      dispatch(fetchBooks());
      toast.success("Book Added Successfully");
    } catch (error) {
      console.log(error);
      dispatch(
        bookActions.setError(
          error.response?.data?.message || "Add Book failed",
        ),
      );
      toast.error("Add Book Failed");
    }
  };
};

export const updateBook = (book) => {
  return async (dispatch) => {
    try {
      await updateBookService(book);
      dispatch(fetchBooks());
      toast.success("Book Updated Successfully");
    } catch (error) {
      console.log(error);
      dispatch(
        bookActions.setError(error.response?.data?.message || "Update failed"),
      );
      toast.error("Update Book Failed");
    }
  };
};

export const deleteBook = (isbn) => {
  return async (dispatch) => {
    try {
      await deleteBookService(isbn);
      dispatch(fetchBooks());
      toast.success("Book Deleted Successfully");
    } catch (error) {
      dispatch(
        bookActions.setError(error.response?.data?.message || "Delete failed"),
      );
      toast.error("Delete Book Failed");
    }
  };
};
