import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";

const BookCard = ({ book, onDelete, onEdit }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-xl transition duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {book.title}
          </h2>

          <p className="text-gray-600 mb-1">Author: {book.author}</p>
          <p className="text-gray-500 text-sm mb-1">ISBN: {book.isbn}</p>
          <p className="text-gray-500 text-sm">
            Publication Year: {book.publicationYear}
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => onEdit(book)}
            className="text-yellow-600 hover:text-blue-800 transition"
          >
            <FontAwesomeIcon icon={faPenToSquare} size="lg" />
          </button>

          <button
            onClick={() => onDelete(book.isbn)}
            className="text-red-600 hover:text-red-800 transition"
          >
            <FontAwesomeIcon icon={faTrash} size="lg" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
