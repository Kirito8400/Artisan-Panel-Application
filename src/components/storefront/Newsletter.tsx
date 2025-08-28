import React, { useState } from 'react';
import { Mail, Check, Gift, Truck, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { toast } from 'sonner@2.0.3';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      toast.success('Successfully subscribed to our newsletter!');
      setEmail('');
    }, 1000);
  };

  const benefits = [
    {
      icon: Gift,
      title: 'Exclusive Offers',
      description: 'Get 10% off your first order and access to member-only sales'
    },
    {
      icon: Mail,
      title: 'New Arrivals',
      description: 'Be the first to know about new artisan products and collections'
    },
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'Enjoy free shipping on orders over $100 for subscribers'
    },
    {
      icon: Shield,
      title: 'No Spam',
      description: 'We respect your inbox. Unsubscribe anytime with one click'
    }
  ];

  if (isSubmitted) {
    return (
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-green-500 p-4">
              <Check className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4">Welcome to the Artesian Family!</h2>
          <p className="text-lg opacity-90 mb-8">
            Thank you for subscribing! Check your email for a special welcome offer.
          </p>
          <Button 
            variant="secondary" 
            onClick={() => setIsSubmitted(false)}
            className="bg-white text-primary hover:bg-gray-100"
          >
            Subscribe Another Email
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Newsletter Content */}
          <div>
            <div className="flex items-center mb-6">
              <div className="rounded-full bg-white/10 p-3 mr-4">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Stay in the Loop
              </h2>
            </div>
            
            <p className="text-lg opacity-90 mb-8">
              Join our newsletter and become part of a community that values authentic craftsmanship. 
              Get exclusive access to new collections, artisan stories, and special offers.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/70 h-12"
                  required
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                className="bg-white text-primary hover:bg-gray-100 px-8 h-12"
              >
                Subscribe Now
              </Button>
            </form>

            <p className="text-sm opacity-75">
              By subscribing, you agree to our{' '}
              <a href="#" className="underline hover:no-underline">Privacy Policy</a>
              {' '}and{' '}
              <a href="#" className="underline hover:no-underline">Terms of Service</a>.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-lg bg-white/10 p-2 flex-shrink-0">
                      <benefit.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">{benefit.title}</h4>
                      <p className="text-sm opacity-80">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="text-center">
            <p className="text-sm opacity-75 mb-4">Trusted by over 10,000 artisan lovers worldwide</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-center">
                <div className="font-semibold">10k+</div>
                <div className="text-xs">Subscribers</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">98%</div>
                <div className="text-xs">Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">0</div>
                <div className="text-xs">Spam</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}