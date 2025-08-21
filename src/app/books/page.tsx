// ไฟล์: src/app/books/page.tsx
import Link from 'next/link';

export default function BooksPage() {
    const books = [
        { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
        { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
        { id: 3, title: "1984", author: "George Orwell" },
        { id: 4, title: "Pride and Prejudice", author: "Jane Austen" }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation */}
            <nav className="bg-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex-shrink-0">
                            <Link href="/" className="text-xl font-bold text-gray-800 hover:text-blue-600">
                                MyWebsite
                            </Link>
                        </div>
                        
                        <div className="flex items-baseline space-x-4">
                            <Link 
                                href="/" 
                                className="text-gray-700 hover:bg-gray-100 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out"
                            >
                                Home
                            </Link>
                            <Link 
                                href="/books" 
                                className="bg-blue-100 text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Books
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Books Collection</h1>
                        <p className="text-gray-600">Discover amazing books in our collection</p>
                    </div>
                    
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {books.map((book) => (
                            <div 
                                key={book.id} 
                                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 hover:border-blue-300"
                            >
                                <div className="h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-md mb-4 flex items-center justify-center">
                                    <span className="text-white text-2xl">📚</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                                    {book.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    by {book.author}
                                </p>
                                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 text-sm font-medium">
                                    View Details
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Add Book Button */}
                    <div className="mt-8 text-center">
                        <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium">
                            + Add New Book
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}