'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SignaturePad } from '@/components/SignaturePad';
import { useAppSelector } from '@/store/store';
import { categoryService } from '@/services/categoryService';
import toast from 'react-hot-toast';

export default function ApplyVendorPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    // Step 1: Business Type & Category
    businessType: 'INDIVIDUAL',
    gstNumber: '',
    panNumber: '',
    primaryCategory: '',
    
    // Step 2: Store Details
    shopName: '',
    displayName: '',
    fullName: '',
    shopDescription: '',
    signature: '',
    
    // Step 3: Address
    businessEmail: '',
    businessPhone: '',
    shopNo: '',
    buildingNo: '',
    addressLine: '',
    landmark: '',
    pinCode: '',
    city: '',
    state: '',
    country: 'India',
    
    // Step 4: Bank Details
    accountNumber: '',
    ifscCode: '',
    accountHolderName: '',
    bankName: '',
  });

  const [progress, setProgress] = useState<{
    step1: boolean;
    step2: boolean;
    step3: boolean;
    step4: boolean;
    percentage: number;
  }>({
    step1: false,
    step2: false,
    step3: false,
    step4: false,
    percentage: 0,
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login first to apply as vendor');
      router.push('/login');
    } else if (user?.role !== 'VENDOR') {
      toast.error('Only vendor accounts can apply');
      router.push('/');
    }
  }, [isAuthenticated, user, router]);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryService.getCategories();
        setCategories(response.categories || []);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const steps = [
    { number: 1, title: 'Business', description: 'Type & Category' },
    { number: 2, title: 'Store', description: 'Details & Signature' },
    { number: 3, title: 'Address', description: 'Location details' },
    { number: 4, title: 'Banking', description: 'Payment details' },
  ];

  const validateStep = (step: number) => {
    if (step === 1) {
      if (!formData.panNumber || !formData.primaryCategory) {
        toast.error('Please fill PAN Number and select Category');
        return false;
      }
      // GSTIN required if not "Books" category
      const selectedCategory = categories.find(c => c._id === formData.primaryCategory);
      if (selectedCategory?.name !== 'Books' && !formData.gstNumber) {
        toast.error('GSTIN is required for this category');
        return false;
      }
    }
    if (step === 2) {
      if (!formData.shopName || !formData.displayName || !formData.fullName || !formData.shopDescription) {
        toast.error('Please fill all store details');
        return false;
      }
      // Validate display name (no spaces)
      if (/\s/.test(formData.displayName)) {
        toast.error('Display name cannot contain spaces');
        return false;
      }
      if (!formData.signature) {
        toast.error('Please provide your signature');
        return false;
      }
    }
    if (step === 3) {
      if (!formData.businessEmail || !formData.businessPhone || !formData.addressLine || !formData.pinCode || !formData.city || !formData.state) {
        toast.error('Please fill all address fields');
        return false;
      }
    }
    if (step === 4) {
      if (!formData.accountNumber || !formData.ifscCode || !formData.accountHolderName || !formData.bankName) {
        toast.error('Please fill all banking fields');
        return false;
      }
    }
    return true;
  };

  const updateProgress = (step: number, completed: boolean) => {
    const newProgress = { ...progress };
    const stepKey = `step${step}` as 'step1' | 'step2' | 'step3' | 'step4';
    newProgress[stepKey] = completed;
    
    const completedSteps = [newProgress.step1, newProgress.step2, newProgress.step3, newProgress.step4]
      .filter(s => s === true).length;
    newProgress.percentage = (completedSteps / 4) * 100;
    
    setProgress(newProgress);
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      updateProgress(currentStep, true);
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSignatureSave = (signatureData: string) => {
    setFormData({ ...formData, signature: signatureData });
    toast.success('Signature saved!');
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return;

    try {
      setLoading(true);
      updateProgress(4, true);

      const vendorData = {
        businessType: formData.businessType,
        gstNumber: formData.gstNumber,
        panNumber: formData.panNumber,
        primaryCategory: formData.primaryCategory,
        
        shopName: formData.shopName,
        displayName: formData.displayName,
        fullName: formData.fullName,
        shopDescription: formData.shopDescription,
        signature: formData.signature,
        
        businessEmail: formData.businessEmail,
        businessPhone: formData.businessPhone,
        businessAddress: {
          shopNo: formData.shopNo,
          buildingNo: formData.buildingNo,
          addressLine: formData.addressLine,
          landmark: formData.landmark,
          pinCode: formData.pinCode,
          city: formData.city,
          state: formData.state,
          country: formData.country,
        },
        
        bankDetails: {
          accountNumber: formData.accountNumber,
          ifscCode: formData.ifscCode,
          accountHolderName: formData.accountHolderName,
          bankName: formData.bankName,
        },
        
        applicationProgress: progress,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/vendor/apply`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(vendorData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Application failed');
      }

      setApplicationSubmitted(true);
      toast.success('Application submitted successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (applicationSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Application Submitted!</h1>
            <p className="text-lg text-gray-600">
              Thank you for applying to become a vendor. Your application is now under review.
            </p>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <p className="text-sm text-gray-700">
                <strong>What's next?</strong>
                <br />
                Our team will review your application within 24-48 hours. You'll receive an email once your account is approved.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button variant="outline">Back to Home</Button>
              </Link>
              <Link href="/login">
                <Button>Logout</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-purple-600" />
              <span className="text-xl font-bold text-gray-900">VendorHub</span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Logged in as: <strong>{user?.name}</strong>
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <ProgressBar percentage={progress.percentage} />
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex-1 flex items-center">
                <div className="flex flex-col items-center w-full">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all ${
                    currentStep > step.number
                      ? 'bg-green-500 text-white'
                      : currentStep === step.number
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {currentStep > step.number ? <Check className="w-6 h-6" /> : step.number}
                  </div>
                  <div className="text-center mt-2">
                    <div className="text-sm font-medium text-gray-900">{step.title}</div>
                    <div className="text-xs text-gray-500">{step.description}</div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-1 flex-1 mx-2 ${
                    currentStep > step.number ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {currentStep === 1 && 'Business Type & Category'}
              {currentStep === 2 && 'Store Details & Signature'}
              {currentStep === 3 && 'Contact & Address'}
              {currentStep === 4 && 'Banking Details'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Business Type & Category */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Business Type</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value="INDIVIDUAL"
                        checked={formData.businessType === 'INDIVIDUAL'}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      />
                      <span>Individual</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        value="COMPANY"
                        checked={formData.businessType === 'COMPANY'}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      />
                      <span>Company</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Primary Category *</label>
                  <select
                    value={formData.primaryCategory}
                    onChange={(e) => setFormData({ ...formData, primaryCategory: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-500"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <Input
                  label="GSTIN"
                  value={formData.gstNumber}
                  onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
                  placeholder="22AAAAA0000A1Z5"
                  helperText={categories.find(c => c._id === formData.primaryCategory)?.name === 'Books' ? 'Optional for Books category' : 'Required'}
                />

                <Input
                  label="PAN Number *"
                  value={formData.panNumber}
                  onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
                  placeholder="ABCDE1234F"
                  required
                />
              </div>
            )}

            {/* Step 2: Store Details & Signature */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <Input
                  label="Full Name (Legal) *"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="John Doe"
                  required
                />

                <Input
                  label="Shop Name *"
                  value={formData.shopName}
                  onChange={(e) => setFormData({ ...formData, shopName: e.target.value })}
                  placeholder="TechStore Pro"
                  required
                />

                <Input
                  label="Display Name (no spaces) *"
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value.replace(/\s/g, '') })}
                  placeholder="techstorepro"
                  helperText="This will be your unique store URL"
                  required
                />

                <Textarea
                  label="Store Description *"
                  value={formData.shopDescription}
                  onChange={(e) => setFormData({ ...formData, shopDescription: e.target.value })}
                  placeholder="Describe your shop and what you sell..."
                  rows={4}
                  maxLength={500}
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Digital Signature *</label>
                  <SignaturePad onSave={handleSignatureSave} />
                  {formData.signature && (
                    <p className="text-sm text-green-600 mt-2">✓ Signature saved</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Address */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="text-sm font-medium">Summary</p>
                  <p className="text-xs text-gray-700 mt-1">Category: {categories.find(c => c._id === formData.primaryCategory)?.name || 'N/A'}</p>
                  <p className="text-xs text-gray-700">Display Name: {formData.displayName || 'N/A'}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Business Email *"
                    type="email"
                    value={formData.businessEmail}
                    onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                    required
                  />
                  <Input
                    label="Business Phone *"
                    value={formData.businessPhone}
                    onChange={(e) => setFormData({ ...formData, businessPhone: e.target.value })}
                    required
                  />
                </div>

                <Input
                  label="PIN Code *"
                  value={formData.pinCode}
                  onChange={(e) => setFormData({ ...formData, pinCode: e.target.value })}
                  placeholder="400001"
                  maxLength={6}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Shop No"
                    value={formData.shopNo}
                    onChange={(e) => setFormData({ ...formData, shopNo: e.target.value })}
                  />
                  <Input
                    label="Building No"
                    value={formData.buildingNo}
                    onChange={(e) => setFormData({ ...formData, buildingNo: e.target.value })}
                  />
                </div>

                <Input
                  label="Address (Road, Area) *"
                  value={formData.addressLine}
                  onChange={(e) => setFormData({ ...formData, addressLine: e.target.value })}
                  placeholder="Main Road, Area Name"
                  required
                />

                <Input
                  label="Landmark"
                  value={formData.landmark}
                  onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                  placeholder="Near Temple"
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City *"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                  />
                  <Input
                    label="State *"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    required
                  />
                </div>
              </div>
            )}

            {/* Step 4: Banking */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="text-sm text-gray-700">
                    <strong>Note:</strong> Banking information is required for payouts.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Account Holder Name *"
                    value={formData.accountHolderName}
                    onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
                    required
                  />
                  <Input
                    label="Bank Name *"
                    value={formData.bankName}
                    onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Account Number *"
                    value={formData.accountNumber}
                    onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                    required
                  />
                  <Input
                    label="IFSC Code *"
                    value={formData.ifscCode}
                    onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
                    placeholder="HDFC0001234"
                    required
                  />
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              {currentStep < 4 ? (
                <Button onClick={handleNext}>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} loading={loading}>
                  Submit Application
                  <Check className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
