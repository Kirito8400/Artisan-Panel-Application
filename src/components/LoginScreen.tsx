import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Phone, Mail } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (method: 'phone' | 'google', data: any) => void;
  onNavigateToSignup: () => void;
}

export function LoginScreen({ onLogin, onNavigateToSignup }: LoginScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!phoneNumber) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setShowOtp(true);
      setIsLoading(false);
    }, 1000);
  };

  const handleVerifyOtp = () => {
    if (otp === '1234') { // Mock OTP verification
      onLogin('phone', { phone: phoneNumber });
    } else {
      alert('Invalid OTP. Use 1234 for testing.');
    }
  };

  const handleGoogleLogin = () => {
    // Simulate Google login
    onLogin('google', { email: 'artisan@example.com' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to your artisan account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="phone" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="phone">Phone</TabsTrigger>
              <TabsTrigger value="google">Google</TabsTrigger>
            </TabsList>
            
            <TabsContent value="phone" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex gap-2">
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    disabled={showOtp}
                  />
                  <Button 
                    variant="outline" 
                    onClick={handleSendOtp}
                    disabled={showOtp || !phoneNumber || isLoading}
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {showOtp && (
                <div className="space-y-2">
                  <Label htmlFor="otp">Enter OTP</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="1234"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={4}
                  />
                  <Button 
                    className="w-full" 
                    onClick={handleVerifyOtp}
                    disabled={!otp}
                  >
                    Verify OTP
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    Use "1234" as OTP for testing
                  </p>
                </div>
              )}

              {!showOtp && (
                <Button 
                  className="w-full" 
                  onClick={handleSendOtp}
                  disabled={!phoneNumber || isLoading}
                >
                  {isLoading ? 'Sending...' : 'Send OTP'}
                </Button>
              )}
            </TabsContent>

            <TabsContent value="google" className="space-y-4">
              <Button 
                className="w-full" 
                variant="outline"
                onClick={handleGoogleLogin}
              >
                <Mail className="w-4 h-4 mr-2" />
                Continue with Google
              </Button>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <button 
                onClick={onNavigateToSignup}
                className="text-primary hover:underline"
              >
                Sign up
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}