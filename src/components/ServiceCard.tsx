import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Eye, MessageCircle, Heart, Star, CheckCircle } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import AddToCartButton from "./cart/AddToCartButton";

export interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  rating?: number;
  featured?: boolean;
  onOrder?: () => void;
  onChat?: () => void;
  onSave?: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  id,
  title,
  description,
  price,
  image,
  rating = 5,
  featured = false,
  onOrder,
  onChat,
  onSave,
}) => (
  <Card className="group relative overflow-hidden border shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
    <Link to={`/services/${id}`} className="block">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors duration-300" />
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-accent/5 rounded-full blur-xl group-hover:bg-accent/10 transition-colors duration-300" />
      <CardHeader className="p-0 relative">
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={image}
            alt={title}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 right-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-full blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
              <div className="relative bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                {price}
              </div>
            </div>
          </div>
          {featured && (
            <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-accent/90 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
                ⭐ Popular
              </div>
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button variant="secondary" size="sm" className="backdrop-blur-sm bg-white/20 hover:bg-white/30 border border-white/30">
              <Eye className="mr-2 h-4 w-4" />
              Quick View
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 relative space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
            Featured Service
          </span>
          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.max(0, Math.min(5, Math.floor(rating || 0))) }, (_, i) => (
              <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-xs text-muted-foreground ml-1">4.9</span>
          </div>
        </div>
        <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
          {title}
        </CardTitle>
        <CardDescription className="text-muted-foreground leading-relaxed text-sm">
          {description}
        </CardDescription>
        <div className="space-y-2">
          <div className="flex items-center text-xs text-muted-foreground">
            <CheckCircle className="mr-2 h-3 w-3 text-success" />
            <span>24-48hr delivery</span>
          </div>
          <div className="flex items-center text-xs text-muted-foreground">
            <CheckCircle className="mr-2 h-3 w-3 text-success" />
            <span>Unlimited revisions</span>
          </div>
        </div>
      </CardContent>
    </Link>
    <div className="pt-4 space-y-3 px-6 pb-6">
      <div className="flex space-x-2">
        <AddToCartButton 
          service={{
            id,
            title,
            description,
            price,
            image,
            category: "Featured"
          }}
          variant="card"
          className="flex-1 group-hover:shadow-lg transition-all duration-300"
        />
        <Button 
          variant="secondary" 
          className="flex-1 group-hover:shadow-lg transition-all duration-300"
          onClick={onOrder}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Order Now
        </Button>
      </div>
      <div className="flex space-x-2">
        <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={onChat}>
          <MessageCircle className="mr-1 h-3 w-3" />
          Chat
        </Button>
        <Button variant="ghost" size="sm" className="flex-1 text-xs" onClick={onSave}>
          <Heart className="mr-1 h-3 w-3" />
          Save
        </Button>
      </div>
    </div>
    <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
  </Card>
);

export default ServiceCard; 