import { useNavigate } from 'react-router';
import { ChevronLeft, Star, MessageCircle } from 'lucide-react';
import { BottomNav } from './BottomNav';

const reviews = [
  {
    id: 1,
    author: 'Jane Smith',
    rating: 5,
    date: '2 days ago',
    comment: 'Excellent service! Very professional and friendly. Highly recommended for anyone in the estate.',
    service: 'Full Grooming Package'
  },
  {
    id: 2,
    author: 'Robert Johnson',
    rating: 4,
    date: '1 week ago',
    comment: 'Great experience overall. The quality is top-notch and prices are very reasonable.',
    service: 'Basic Bath & Brush'
  },
  {
    id: 3,
    author: 'Lisa Anderson',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Amazing! Will definitely be coming back. So convenient to have this in our community.',
    service: 'Nail Trim & Paw Care'
  },
  {
    id: 4,
    author: 'Michael Brown',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Best grooming service in the estate. My dog always looks amazing after visiting.',
    service: 'Full Grooming Package'
  },
  {
    id: 5,
    author: 'Sarah Wilson',
    rating: 4,
    date: '1 month ago',
    comment: 'Very satisfied with the service. Will be returning regularly.',
    service: 'Basic Bath & Brush'
  }
];

const ratingBreakdown = [
  { stars: 5, count: 95, percentage: 75 },
  { stars: 4, count: 24, percentage: 19 },
  { stars: 3, count: 6, percentage: 5 },
  { stars: 2, count: 1, percentage: 1 },
  { stars: 1, count: 1, percentage: 0 }
];

export function ReviewsScreen() {
  const navigate = useNavigate();

  const totalReviews = ratingBreakdown.reduce((sum, item) => sum + item.count, 0);
  const averageRating = 4.8;

  return (
    <div className="size-full flex flex-col bg-white relative">
      <div className="bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] pt-8 pb-6 px-5 rounded-b-[1.5rem]">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate('/business-dashboard')} className="text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl text-white">Customer Reviews</h1>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-4xl text-white mb-1">{averageRating}</div>
              <div className="flex gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(averageRating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'fill-white/30 text-white/30'
                    }`}
                  />
                ))}
              </div>
              <div className="text-white/80 text-xs">{totalReviews} reviews</div>
            </div>

            <div className="flex-1 space-y-1">
              {ratingBreakdown.map((item) => (
                <div key={item.stars} className="flex items-center gap-2 text-xs">
                  <span className="text-white w-8">{item.stars} ⭐</span>
                  <div className="flex-1 bg-white/20 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-yellow-400 h-full rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-white/80 w-8 text-right">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 pb-20">
        {reviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mb-4">
              <MessageCircle className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg text-gray-900 mb-2">No reviews yet</h3>
            <p className="text-gray-500 text-center text-sm">
              Customer reviews will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] rounded-full flex items-center justify-center text-white">
                      {review.author[0]}
                    </div>
                    <div>
                      <h4 className="text-gray-900 text-sm">{review.author}</h4>
                      <p className="text-gray-500 text-xs">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-700">{review.rating}</span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg px-3 py-2 mb-3">
                  <p className="text-xs text-gray-500">Service received:</p>
                  <p className="text-sm text-gray-900">{review.service}</p>
                </div>

                <p className="text-gray-700 text-sm leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
