import React, { useEffect, useState } from 'react';
import { Star, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import AuthUser from '../../Auth/AuthUser';

export default function AdminReviews() {
  const { http } = AuthUser();

  const [reviews, setReviews] = useState([]);

  // 1. सगळे reviews आणणे
  const getReviews = async () => {
    try {
      const res = await http.get('/admin/reviews');
      setReviews(res.data.reviews);
    } catch (error) {
      toast.error('Reviews load not yet');
    }
  };

  useEffect(() => {
    getReviews();
  }, []);

  // 2. Review delete करणे
  const handleDelete = async (review) => {
    if (!window.confirm('Delete this review?')) return;

    try {
      await http.delete(`/admin/reviews/${review._id}`);
      toast.success('Review deleted');
      getReviews();
    } catch (error) {
      toast.error('Error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Course Reviews & Ratings
        </h1>
        <span className="text-xs font-semibold text-slate-500">
          {reviews.length} Total Reviews
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 uppercase">
              <th className="px-5 py-3">Student</th>
              <th className="px-5 py-3">Course</th>
              <th className="px-5 py-3">Rating</th>
              <th className="px-5 py-3">Comment</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {reviews.length === 0 && (
              <tr>
                <td colSpan="6" className="px-5 py-6 text-center text-slate-500">
                  No reviews found
                </td>
              </tr>
            )}

            {reviews.map((review) => (
              <tr key={review._id}>
                <td className="px-5 py-3 font-bold">{review.student?.name || '-'}</td>
                <td className="px-5 py-3">{review.course?.title || '-'}</td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1 font-bold text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {review.rating}
                  </span>
                </td>
                <td className="px-5 py-3 max-w-xs truncate">{review.comment || '-'}</td>
                <td className="px-5 py-3">
                  {new Date(review.createdAt).toLocaleDateString()}
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    onClick={() => handleDelete(review)}
                    className="p-1.5 border border-rose-200 text-rose-600 rounded-lg"
                    title="Delete review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}