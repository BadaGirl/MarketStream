import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ChevronLeft, Star, Send } from 'lucide-react';
import { BottomNav } from './BottomNav';

interface LocationState {
  businessName?: string;
  businessImage?: string;
  serviceReceived?: string;
}

export function LeaveReviewScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [review, setReview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const businessName = state?.businessName || 'Business';
  const businessImage = state?.businessImage || '';
  const serviceReceived = state?.serviceReceived || '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    if (review.trim().length < 10) {
      alert('Please write at least 10 characters in your review');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your review!');
      navigate('/enquiries');
    }, 1500);
  };

  return (
    <div className="size-full flex flex-col bg-white relative">
      <div className="bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] pt-8 pb-6 px-5 rounded-b-[1.5rem]">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(-1)} className="text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl text-white">Leave a Review</h1>
        </div>

        {/* Business Info */}
        {businessImage && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3">
            <img
              src={businessImage}
              alt={businessName}
              className="w-14 h-14 rounded-lg object-cover"
            />
            <div>
              <h3 className="text-white font-medium">{businessName}</h3>
              {serviceReceived && (
                <p className="text-white/80 text-sm">{serviceReceived}</p>
              )}
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-6 pb-24">
        {/* Star Rating */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-3 text-sm font-medium">
            How would you rate your experience? *
          </label>
          <div className="flex items-center justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-12 h-12 transition-colors ${
                    star <= (hoveredRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-gray-200 text-gray-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="text-center">
            {rating > 0 && (
              <p className="text-sm text-gray-600">
                {rating === 1 && 'Poor'}
                {rating === 2 && 'Fair'}
                {rating === 3 && 'Good'}
                {rating === 4 && 'Very Good'}
                {rating === 5 && 'Excellent'}
              </p>
            )}
          </div>
        </div>

        {/* Review Text */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2 text-sm font-medium">
            Tell us about your experience *
          </label>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#8B3A3E] focus:outline-none transition-colors resize-none"
            placeholder="Share details about your experience with this business..."
            rows={6}
            maxLength={500}
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-gray-500">Minimum 10 characters</p>
            <p className="text-xs text-gray-500">{review.length}/500</p>
          </div>
        </div>

        {/* Tips for Writing Reviews */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Tips for helpful reviews:</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Mention specific aspects of the service</li>
            <li>• Be honest and constructive</li>
            <li>• Describe what you liked or didn't like</li>
            <li>• Help others make informed decisions</li>
          </ul>
        </div>

        {/* Submit Button */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 bg-white border-2 border-gray-300 text-gray-700 py-4 rounded-xl hover:bg-gray-50 transition-colors"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-[#8B3A3E] to-[#0D7C7B] text-white py-4 rounded-xl shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>Submitting...</>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Review
              </>
            )}
          </button>
        </div>
      </form>

      <BottomNav />
    </div>
  );
}
