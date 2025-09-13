import { useState, useEffect } from "react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({
    caseNumber: "",
    clientName: "",
    reviewerName: "",
    rating: 5,
    reviewText: "",
    category: "service",
    isPublic: true
  });

  // Load reviews from API
  const loadReviews = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/reviews');
      const data = await response.json();
      
      if (data.success) {
        setReviews(data.data);
      } else {
        throw new Error(data.message || 'Failed to fetch reviews');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error loading reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingReview 
        ? `http://localhost:5000/api/reviews/${editingReview.id || editingReview._id}`
        : 'http://localhost:5000/api/reviews';
      
      const method = editingReview ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (data.success) {
        await loadReviews();
        setShowForm(false);
        setEditingReview(null);
        setFormData({
          caseNumber: "",
          clientName: "",
          reviewerName: "",
          rating: 5,
          reviewText: "",
          category: "service",
          isPublic: true
        });
      } else {
        throw new Error(data.message || 'Failed to save review');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error saving review:', err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/reviews/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();
      
      if (data.success) {
        await loadReviews();
      } else {
        throw new Error(data.message || 'Failed to delete review');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error deleting review:', err);
    }
  };

  // Handle edit
  const handleEdit = (review) => {
    setEditingReview(review);
    setFormData({
      caseNumber: review.caseNumber || "",
      clientName: review.clientName || "",
      reviewerName: review.reviewerName || "",
      rating: review.rating || 5,
      reviewText: review.reviewText || "",
      category: review.category || "service",
      isPublic: review.isPublic !== undefined ? review.isPublic : true
    });
    setShowForm(true);
  };

  // Calculate average rating
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 0;

  // Filter reviews by category
  const [filterCategory, setFilterCategory] = useState("all");
  const filteredReviews = filterCategory === "all" 
    ? reviews 
    : reviews.filter(review => review.category === filterCategory);

  // Generate star display
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      >
        ⭐
      </span>
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fde8e8] to-[#f8b4b4] p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-[#571414] text-lg">Loading reviews...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fde8e8] to-[#f8b4b4] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-[#fbd5d5] p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-[#571414] mb-2">Reviews & Feedback</h1>
              <p className="text-gray-600 mb-4">
                Manage client reviews and feedback for court cases and services
              </p>
              <div className="flex items-center gap-6">
                <div className="text-sm text-gray-500">
                  Total Reviews: <span className="font-semibold text-[#571414]">{reviews.length}</span>
                </div>
                <div className="text-sm text-gray-500">
                  Average Rating: <span className="font-semibold text-[#571414]">{averageRating} ⭐</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setShowForm(!showForm);
                setEditingReview(null);
                setFormData({
                  caseNumber: "",
                  clientName: "",
                  reviewerName: "",
                  rating: 5,
                  reviewText: "",
                  category: "service",
                  isPublic: true
                });
              }}
              className="bg-gradient-to-r from-[#771d1d] to-[#571414] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
            >
              <span className="text-lg">+</span>
              Add New Review
            </button>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* Filter controls */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-[#fbd5d5] p-6 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <label className="text-sm font-medium text-[#571414]">Filter by Category:</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-[#fbd5d5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#771d1d] bg-white"
            >
              <option value="all">All Categories</option>
              <option value="service">Service Quality</option>
              <option value="communication">Communication</option>
              <option value="efficiency">Case Efficiency</option>
              <option value="outcome">Case Outcome</option>
              <option value="overall">Overall Experience</option>
            </select>
          </div>
        </div>

        {/* Review Form */}
        {showForm && (
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-[#fbd5d5] p-6 mb-6">
            <h2 className="text-xl font-bold text-[#571414] mb-4">
              {editingReview ? 'Edit Review' : 'Add New Review'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#571414] mb-1">
                    Case Number
                  </label>
                  <input
                    type="text"
                    value={formData.caseNumber}
                    onChange={(e) => setFormData({ ...formData, caseNumber: e.target.value })}
                    className="w-full px-4 py-2 border border-[#fbd5d5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#771d1d]"
                    placeholder="Enter case number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#571414] mb-1">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full px-4 py-2 border border-[#fbd5d5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#771d1d]"
                    placeholder="Enter client name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#571414] mb-1">
                    Reviewer Name
                  </label>
                  <input
                    type="text"
                    value={formData.reviewerName}
                    onChange={(e) => setFormData({ ...formData, reviewerName: e.target.value })}
                    className="w-full px-4 py-2 border border-[#fbd5d5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#771d1d]"
                    placeholder="Enter reviewer name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#571414] mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-[#fbd5d5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#771d1d]"
                  >
                    <option value="service">Service Quality</option>
                    <option value="communication">Communication</option>
                    <option value="efficiency">Case Efficiency</option>
                    <option value="outcome">Case Outcome</option>
                    <option value="overall">Overall Experience</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#571414] mb-1">
                    Rating
                  </label>
                  <select
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-[#fbd5d5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#771d1d]"
                  >
                    <option value={5}>5 Stars - Excellent</option>
                    <option value={4}>4 Stars - Very Good</option>
                    <option value={3}>3 Stars - Good</option>
                    <option value={2}>2 Stars - Fair</option>
                    <option value={1}>1 Star - Poor</option>
                  </select>
                </div>
                <div className="flex items-center">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.isPublic}
                      onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                      className="mr-2 text-[#771d1d] focus:ring-[#771d1d]"
                    />
                    <span className="text-sm text-[#571414]">Make review public</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#571414] mb-1">
                  Review Text
                </label>
                <textarea
                  value={formData.reviewText}
                  onChange={(e) => setFormData({ ...formData, reviewText: e.target.value })}
                  className="w-full px-4 py-2 border border-[#fbd5d5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#771d1d]"
                  rows="4"
                  placeholder="Enter detailed review..."
                  required
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#771d1d] to-[#571414] text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
                >
                  {editingReview ? 'Update Review' : 'Save Review'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingReview(null);
                  }}
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <div
              key={review._id || review.id}
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-[#fbd5d5] p-6 hover:shadow-2xl transition-all duration-200"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-[#571414] text-lg">{review.clientName}</h3>
                  <p className="text-sm text-gray-500">by {review.reviewerName}</p>
                  {review.caseNumber && (
                    <p className="text-xs text-gray-400">Case: {review.caseNumber}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(review)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(review._id || review.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-2">
                  {renderStars(review.rating)}
                  <span className="text-sm text-gray-600">({review.rating}/5)</span>
                </div>
                <span className="text-xs bg-[#fbd5d5] text-[#571414] px-2 py-1 rounded-full">
                  {review.category?.replace('_', ' ')}
                </span>
              </div>
              
              <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                {review.reviewText}
              </p>
              
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                <span className={`px-2 py-1 rounded-full ${
                  review.isPublic 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {review.isPublic ? 'Public' : 'Private'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-[#fbd5d5] p-12 text-center">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="text-xl font-semibold text-[#571414] mb-2">No Reviews Found</h3>
            <p className="text-gray-600 mb-6">
              {filterCategory === "all" 
                ? "No reviews have been added yet." 
                : `No reviews found in the "${filterCategory}" category.`
              }
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-[#771d1d] to-[#571414] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Add First Review
            </button>
          </div>
        )}
      </div>
    </div>
  );
}