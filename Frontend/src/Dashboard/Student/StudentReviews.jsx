import React, { useEffect, useState } from 'react';
import { Star, MessageSquare } from 'lucide-react';
import AuthUser from '../../Auth/AuthUser';

export default function StudentReviews() {

  const [review, setReview] = useState([]);
  const { http } = AuthUser();

  const getReviews = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setReview([]);
      return;
    }

    try {
      const res = await http.get("/get/my-reviews", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("My Reviews:", res.data);
      setReview(res.data.reviews);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getReviews();
  }, []);


  return (
    <div className="space-y-4">
      {review.length === 0 ? (
        <p className="text-sm text-slate-500">
          You have not submitted any reviews yet.
        </p>
      ) : (
        review.map((data) => (
          <div
            key={data._id}
            className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {data.course?.title || "Course"}
                </h3>
                <p className="text-xs text-slate-500">
                  Student: {data.student?.name || "Student"}
                </p>
              </div>

              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= data.rating
                        ? "fill-amber-400 text-amber-400"
                        : "fill-slate-200 text-slate-300"
                      }`}
                  />
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-600 italic">
              {data.comment}
            </p>

            <div className="text-[11px] text-slate-400">
              Posted on{" "}
              {new Date(data.createdAt).toLocaleDateString("en-IN")}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
