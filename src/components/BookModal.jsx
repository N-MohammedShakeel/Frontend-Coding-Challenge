import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const BookModal = ({ isOpen, onClose, onSubmit, editingBook }) => {
  const [book, setBook] = useState({
    isbn: "",
    title: "",
    author: "",
    publicationYear: "",
  });

  useEffect(() => {
    if (editingBook) {
      setBook(editingBook);
    } else {
      setBook({
        isbn: "",
        title: "",
        author: "",
        publicationYear: "",
      });
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !book.isbn.trim() ||
      !book.title.trim() ||
      !book.author.trim() ||
      !book.publicationYear
    ) {
      toast.error("Fields should not be empty");
      return;
    }

    setBook({
      isbn: "",
      title: "",
      author: "",
      publicationYear: "",
    });

    onSubmit(book);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            {editingBook ? "Update Book" : "Add Book"}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-xl"
          >
            close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="isbn"
            placeholder="ISBN"
            value={book.isbn}
            onChange={handleChange}
            disabled={editingBook}
            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={book.title}
            onChange={handleChange}
            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={book.author}
            onChange={handleChange}
            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="number"
            name="publicationYear"
            placeholder="Publication Year"
            value={book.publicationYear}
            onChange={handleChange}
            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl font-semibold hover:bg-gray-900 transition"
          >
            {editingBook ? "Update Book" : "Add Book"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookModal;
