import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import InquiryModal from "./InquiryModal";

type ServiceCardProps = {
  title: string;
  price: string;
  image: string;
  tags: string[];
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
  showInquiryButton?: boolean;
};

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  price,
  image,
  tags,
  description,
  buttonText = "Learn More",
  onButtonClick,
  className = "",
}) => {
const [isInquiryModalOpen, setInquiryModalOpen] = useState(false);

  const toggleInquiryModal = () => {
    setInquiryModalOpen(!isInquiryModalOpen);
  };

  return (
    <motion.div
      className={`group relative overflow-hidden rounded-xl bg-card shadow-md ${className}`}
      whileHover={{
        rotateX: 5,
        rotateY: 5,
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      {/* Responsive Image with Lazy Loading */}
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={image}
          srcSet={`${image} 480w, ${image.replace('.jpg', '@2x.jpg')} 800w`}
          sizes="(max-width: 600px) 480px, 800px"
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title and Price */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>
          <span className="text-2xl font-bold text-primary ml-4">
            {price}
          </span>
        </div>

        {/* Description */}
        {description && (
          <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
            {description}
          </p>
        )}

{/* Button */}
        <motion.button
          className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg font-medium transition-all duration-300 hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          onClick={onButtonClick}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}
          whileTap={{ scale: 0.98 }}
        >
          {buttonText}
        </motion.button>

        {/* Inquiry Button */}
        {showInquiryButton && (
          <motion.button
            className="mt-3 w-full bg-secondary text-secondary-foreground py-2 px-4 rounded-lg font-medium transition-all duration-300 hover:bg-secondary-hover focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 flex justify-center items-center gap-2"
            onClick={toggleInquiryModal}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageSquare className="h-5 w-5" />
            Send Inquiry
          </motion.button>
        )}

        {/* Inquiry Modal */}
        {showInquiryButton && (
          <InquiryModal
            isOpen={isInquiryModalOpen}
            onClose={toggleInquiryModal}
            serviceName={title}
          />
        )}
      </div>

      {/* 3D hover effect overlay */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          transform: "translateZ(10px)",
        }}
      />

      {/* Shine effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      </div>
    </motion.div>
  );
};

export default ServiceCard;
