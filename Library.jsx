import React, { useState } from 'react';
import './Library.css';

function Library() {
  // State for the list of all books
  const [books, setBooks] = useState([
    { id: 1, title: '1984', author: 'George Orwell' },
    { id: 2, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  ]);

  // State for the new book form inputs
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookAuthor, setNewBookAuthor] = useState('');

  // State for the search query
  const [searchQuery, setSearchQuery] = useState('');

  // Handler for adding a new book
  const handleAddBook = () => {
    // Basic validation to ensure fields are not empty
    if (newBookTitle.trim() === '' || newBookAuthor.trim() === '') {
      alert('Please enter both title and author.');
      return;
    }

    const newBook = {
      id: Date.now(), // Use a timestamp for a unique ID
      title: newBookTitle,
      author: newBookAuthor,
    };

    setBooks([...books, newBook]); // Add the new book to the list
    setNewBookTitle(''); // Clear the input fields
    setNewBookAuthor('');
  };

  // Handler for removing a book
  const handleRemoveBook = (bookId) => {
    const updatedBooks = books.filter((book) => book.id !== bookId);
    setBooks(updatedBooks);
  };

  // Filter books based on the search query
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="library-container">
      <h2>Library Management</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by title or author"
        className="search-input"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Add Book Form */}
      <div className="add-book-form">
        <input
          type="text"
          placeholder="New book title"
          value={newBookTitle}
          onChange={(e) => setNewBookTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="New book author"
          value={newBookAuthor}
          onChange={(e) => setNewBookAuthor(e.target.value)}
        />
        <button onClick={handleAddBook}>Add Book</button>
      </div>

      {/* Book List */}
      <div className="book-list">
        {filteredBooks.map((book) => (
          <div key={book.id} className="book-item">
            <span>
              <strong>{book.title}</strong> by {book.author}
            </span>
            <button onClick={() => handleRemoveBook(book.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Library;