import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Testimonial = {
  id: string | number;
  name: string;
  role?: string;
  company?: string;
  content: string;
  avatar?: string;
  rating?: number;
};

type TestimonialCarouselProps = {
  testimonials: Testimonial[];
  autoplay?: boolean;
  showNavigation?: boolean;
  showPagination?: boolean;
  slidesPerView?: number;
  spaceBetween?: number;
  className?: string;
};

const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  testimonials,
  autoplay = true,
  showNavigation = true,
  showPagination = true,
  slidesPerView = 1,
  spaceBetween = 30,
  className = "",
}) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-lg ${
          index < rating ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className={`testimonial-carousel ${className}`}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        navigation={showNavigation}
        pagination={showPagination ? { clickable: true } : false}
        autoplay={
          autoplay
            ? {
                delay: 5000,
                disableOnInteraction: false,
              }
            : false
        }
        breakpoints={{
          640: {
            slidesPerView: Math.min(2, slidesPerView),
          },
          1024: {
            slidesPerView: Math.min(3, slidesPerView),
          },
        }}
        className="testimonial-swiper"
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial.id}>
            <div className="bg-card p-6 rounded-lg shadow-md h-full flex flex-col">
              <div className="flex-1">
                <p className="text-card-foreground mb-4 italic">
                  "{testimonial.content}"
                </p>
                {testimonial.rating && (
                  <div className="flex mb-4">
                    {renderStars(testimonial.rating)}
                  </div>
                )}
              </div>
              <div className="flex items-center">
                {testimonial.avatar && (
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                )}
                <div>
                  <h4 className="font-semibold text-card-foreground">
                    {testimonial.name}
                  </h4>
                  {testimonial.role && (
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                      {testimonial.company && ` at ${testimonial.company}`}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialCarousel;
