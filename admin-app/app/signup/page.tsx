'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { OTPInput } from '@/components/ui/OTPInput';
import authService from '@/services/authService';
import toast from 'react-hot-toast';

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'details' | 'verify'>('details');
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });

  const [verification, setVerification] = useState({
    mobileOTP: '',
    emailOTP: '',
    mobileVerified: false,
    emailVerified: false,
    mobileSent: false,
    emailSent: false,
  });

  const handleContinue = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.mobile || !formData.password) {
      toast.error('Please fill all fields');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setStep('verify');
  };

  const handleSendMobileOTP = async () => {
    try {
      setLoading(true);
      await authService.sendOTP({ type: 'mobile', value: formData.mobile });
      setVerification({ ...verification, mobileSent: true });
      toast.success('OTP sent to mobile (use 123456)');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleSendEmailOTP = async () => {
    try {
      setLoading(true);
      await authService.sendOTP({ type: 'email', value: formData.email });
      setVerification({ ...verification, emailSent: true });
      toast.success('OTP sent to email (use 123456)');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyMobile = async (otp: string) => {
    try {
      setLoading(true);
      await authService.verifyOTP({ type: 'mobile', value: formData.mobile, otp });
      setVerification({ ...verification, mobileVerified: true, mobileOTP: otp });
      toast.success('Mobile verified!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmail = async (otp: string) => {
    try {
      setLoading(true);
      await authService.verifyOTP({ type: 'email', value: formData.email, otp });
      setVerification({ ...verification, emailVerified: true, emailOTP: otp });
      toast.success('Email verified!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!verification.mobileVerified || !verification.emailVerified) {
      toast.error('Please verify both mobile and email');
      return;
    }

    try {
      setLoading(true);
      await authService.register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        mobile: formData.mobile,
        password: formData.password,
        role: 'VENDOR',
      });
      toast.success('Account created! Please login.');
      router.push('/login');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
              <ShoppingBag className="w-6 h-6 text-purple-600" />
              <span className="text-xl font-bold text-gray-900">VendorHub</span>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="sm">Login</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center px-4 py-12">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>
              {step === 'details' ? 'Create Vendor Account' : 'Verify Your Details'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {step === 'details' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                  />
                  <Input
                    label="Last Name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    required
                  />
                </div>
                
                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                
                <Input
                  label="Mobile"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  placeholder="+91 1234567890"
                  required
                />
                
                <Input
                  label="Password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
                
                <Input
                  label="Confirm Password"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                />

                <Button onClick={handleContinue} className="w-full">
                  Continue to Verification
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Mobile: {formData.mobile}</label>
                    {verification.mobileVerified && (
                      <Check className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  
                  {!verification.mobileSent ? (
                    <Button onClick={handleSendMobileOTP} variant="outline" className="w-full">
                      Send OTP to Mobile
                    </Button>
                  ) : !verification.mobileVerified ? (
                    <div className="space-y-2">
                      <OTPInput onComplete={handleVerifyMobile} />
                      <p className="text-xs text-gray-600 text-center">Demo OTP: 123456</p>
                    </div>
                  ) : (
                    <div className="text-green-600 text-sm text-center">✓ Mobile Verified</div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Email: {formData.email}</label>
                    {verification.emailVerified && (
                      <Check className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  
                  {!verification.emailSent ? (
                    <Button onClick={handleSendEmailOTP} variant="outline" className="w-full">
                      Send OTP to Email
                    </Button>
                  ) : !verification.emailVerified ? (
                    <div className="space-y-2">
                      <OTPInput onComplete={handleVerifyEmail} />
                      <p className="text-xs text-gray-600 text-center">Demo OTP: 123456</p>
                    </div>
                  ) : (
                    <div className="text-green-600 text-sm text-center">✓ Email Verified</div>
                  )}
                </div>

                <Button 
                  onClick={handleSubmit} 
                  disabled={!verification.mobileVerified || !verification.emailVerified}
                  loading={loading}
                  className="w-full"
                >
                  Create Account
                </Button>

                <Button onClick={() => setStep('details')} variant="outline" className="w-full">
                  Back to Details
                </Button>
              </div>
            )}

            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{' '}
              <Link href="/login" className="text-purple-600 font-medium hover:underline">
                Login here
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
