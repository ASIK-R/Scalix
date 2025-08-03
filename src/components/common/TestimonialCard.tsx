import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export interface TestimonialCardProps {
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating?: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, avatar, content, rating = 5 }) => (
  <Card className="hover:shadow-hover transition-all duration-200">
    <CardContent className="p-6">
      <div className="flex items-center mb-4">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full mr-4"
        />
        <div>
          <h4 className="font-semibold text-foreground">{name}</h4>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
      <div className="flex mb-3">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
        ))}
      </div>
      <p className="text-muted-foreground italic">"{content}"</p>
    </CardContent>
  </Card>
);

export default TestimonialCard; 