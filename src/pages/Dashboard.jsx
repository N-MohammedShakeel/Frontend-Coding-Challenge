import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addBook,
  deleteBook,
  fetchBooks,
  searchBookByISBN,
  updateBook,
} from "../store/actions";
import BookCard from "../components/BookCard";
import BookModal from "../components/BookModal";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { books, loading } = useSelector((state) => state.books);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleDelete = (isbn) => {
    dispatch(deleteBook(isbn));
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setIsOpen(true);
  };

  const handleAddBook = () => {
    setEditingBook(null);
    setIsOpen(true);
  };

  const handleSubmit = (book) => {
    if (editingBook) {
      dispatch(updateBook(book));
    } else {
      dispatch(addBook(book));
    }
    setIsOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/signin");
  };

  const handleSearch = () => {
    if (!search && search.trim() === "") {
      dispatch(fetchBooks());
    } else {
      dispatch(searchBookByISBN(search));
    }
    setSearch("");
  };

  return (
    <div className="min-h-screen bg-linear-0-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between lg:items-center gap-5 mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">My Books</h1>

          <p className="text-gray-500 mt-2">
            Manage your personal book collection
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search by ISBN"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-5 py-3 rounded-2xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-black"
            />

            <button
              onClick={handleSearch}
              className=" text-black px-5 py-3 rounded-2xl font-bold border-2 "
            >
              Search
            </button>
          </div>

          <button
            onClick={handleAddBook}
            className="bg-black text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-900 transition shadow-lg"
          >
            + Add Book
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-900 transition shadow-lg"
          >
            Logout
          </button>
        </div>
      </div>

      {loading && <p className="text-center text-gray-600">Loading books...</p>}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.isbn}
            book={book}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </div>

      {!loading && books?.length === 0 && (
        <div className="text-center mt-20">
          <h2 className="text-2xl font-semibold text-gray-700">
            No Books Found
          </h2>

          <p className="text-gray-500 mt-2">
            Try another ISBN or add a new book.
          </p>
        </div>
      )}

      <BookModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
        editingBook={editingBook}
      />
    </div>
  );
};

export default Dashboard;
