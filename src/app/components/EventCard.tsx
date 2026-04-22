import { Calendar, MapPin, Users } from "lucide-react";
import { Link } from "react-router";
import { Event } from "../data/mockData";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface EventCardProps {
  event: Event;
  isRegistered?: boolean;
}

const categoryColors = {
  technical: "bg-blue-100 text-blue-700",
  cultural: "bg-purple-100 text-purple-700",
  sports: "bg-green-100 text-green-700",
  academic: "bg-orange-100 text-orange-700",
};

export default function EventCard({ event, isRegistered }: EventCardProps) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-video w-full overflow-hidden">
        <img 
          src={event.bannerImage} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <Badge className={categoryColors[event.category]}>
            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
          </Badge>
          {isRegistered && (
            <Badge className="bg-green-100 text-green-700">Registered</Badge>
          )}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.shortDescription}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4" />
            <span>{event.organizer}</span>
          </div>
        </div>

        <Link to={`/events/${event.id}`}>
          <Button className="w-full bg-blue-600 hover:bg-blue-700">
            {isRegistered ? 'View Details' : 'Register Now'}
          </Button>
        </Link>
      </div>
    </Card>
  );
}
