'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { Table } from '@/components/ui/Table';
import { Loader } from '@/components/ui/Loader';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Checkbox } from '@/components/ui/Checkbox';
import { Radio } from '@/components/ui/Radio';
import { Switch } from '@/components/ui/Switch';
import { Tabs } from '@/components/ui/Tabs';
import { Tooltip } from '@/components/ui/Tooltip';
import { Alert } from '@/components/ui/Alert';
import { Avatar } from '@/components/ui/Avatar';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton, SkeletonText, SkeletonCard } from '@/components/ui/Skeleton';
import { Mail, Search, Plus, Package, HelpCircle } from 'lucide-react';

export default function ComponentsDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectValue, setSelectValue] = useState('');
  const [switchValue, setSwitchValue] = useState(false);
  const [radioValue, setRadioValue] = useState('option1');

  const sampleData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active', role: 'Vendor' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Pending', role: 'Vendor' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'Suspended', role: 'Customer' },
  ];

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    {
      key: 'status',
      header: 'Status',
      render: (item: any) => (
        <Badge
          variant={
            item.status === 'Active' ? 'success' :
            item.status === 'Pending' ? 'warning' :
            'error'
          }
        >
          {item.status}
        </Badge>
      ),
    },
    { key: 'role', header: 'Role' },
  ];

  const selectOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  const tabs = [
    { value: 'tab1', label: 'Overview', content: <div className="p-4">Overview content goes here</div> },
    { value: 'tab2', label: 'Details', content: <div className="p-4">Details content goes here</div> },
    { value: 'tab3', label: 'Settings', content: <div className="p-4">Settings content goes here</div> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <Breadcrumbs
            items={[
              { label: 'Dashboard', href: '/' },
              { label: 'Components', href: '/components-demo' },
              { label: 'Demo' },
            ]}
          />
          <h1 className="text-4xl font-bold text-gray-900 mb-2 mt-4">UI Components Demo</h1>
          <p className="text-gray-600">Complete library of 18 enterprise-grade components</p>
        </div>

        {/* Avatars */}
        <Card>
          <CardHeader>
            <CardTitle>Avatars</CardTitle>
            <CardDescription>User profile pictures with fallback initials</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar size="sm" fallback="SM" />
              <Avatar size="md" fallback="John Doe" />
              <Avatar size="lg" fallback="Jane Smith" />
              <Avatar size="xl" fallback="BS" />
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Alerts</CardTitle>
            <CardDescription>Contextual feedback messages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Alert variant="info" title="Information">
                This is an informational alert message.
              </Alert>
              <Alert variant="success" title="Success">
                Your changes have been saved successfully!
              </Alert>
              <Alert variant="warning" title="Warning">
                Please review your changes before proceeding.
              </Alert>
              <Alert variant="error" title="Error" onClose={() => alert('Closed')}>
                An error occurred. Please try again.
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Form Elements */}
        <Card>
          <CardHeader>
            <CardTitle>Form Elements</CardTitle>
            <CardDescription>Select, Textarea, Checkbox, Radio, and Switch</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Select
                  label="Select Option"
                  options={selectOptions}
                  value={selectValue}
                  onChange={setSelectValue}
                  placeholder="Choose an option"
                />

                <Textarea
                  label="Description"
                  placeholder="Enter description..."
                  helperText="Maximum 500 characters"
                />

                <div className="space-y-3">
                  <Checkbox
                    label="Accept terms and conditions"
                    description="I agree to the terms and privacy policy"
                  />
                  <Checkbox label="Subscribe to newsletter" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-900">Choose an option:</label>
                  <Radio
                    name="radio-group"
                    label="Option 1"
                    description="This is the first option"
                    checked={radioValue === 'option1'}
                    onChange={() => setRadioValue('option1')}
                  />
                  <Radio
                    name="radio-group"
                    label="Option 2"
                    checked={radioValue === 'option2'}
                    onChange={() => setRadioValue('option2')}
                  />
                  <Radio
                    name="radio-group"
                    label="Option 3"
                    checked={radioValue === 'option3'}
                    onChange={() => setRadioValue('option3')}
                  />
                </div>

                <Switch
                  checked={switchValue}
                  onChange={setSwitchValue}
                  label="Enable notifications"
                  description="Receive email notifications for updates"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
            <CardDescription>Navigation tabs with content switching</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs tabs={tabs} defaultValue="tab1" />
          </CardContent>
        </Card>

        {/* Tooltip */}
        <Card>
          <CardHeader>
            <CardTitle>Tooltips</CardTitle>
            <CardDescription>Hover to see tooltips in different positions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 justify-center items-center py-12">
              <Tooltip content="Tooltip on top" position="top">
                <Button size="sm">Top</Button>
              </Tooltip>
              <Tooltip content="Tooltip on right" position="right">
                <Button size="sm">Right</Button>
              </Tooltip>
              <Tooltip content="Tooltip on bottom" position="bottom">
                <Button size="sm">Bottom</Button>
              </Tooltip>
              <Tooltip content="Tooltip on left" position="left">
                <Button size="sm">Left</Button>
              </Tooltip>
            </div>
          </CardContent>
        </Card>

        {/* Buttons */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Different button variants and sizes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="success">Success</Button>
                <Button variant="error">Error</Button>
                <Button variant="warning">Warning</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button loading>Loading</Button>
                <Button leftIcon={<Plus className="w-4 h-4" />}>With Icon</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inputs */}
        <Card>
          <CardHeader>
            <CardTitle>Inputs</CardTitle>
            <CardDescription>Form inputs with different states</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Email" type="email" placeholder="Enter your email" />
              <Input
                label="Search"
                placeholder="Search..."
                icon={<Search className="w-4 h-4" />}
              />
              <Input
                label="With Error"
                placeholder="Invalid input"
                error="This field is required"
              />
              <Input
                label="With Helper"
                placeholder="Your name"
                helperText="This will be displayed publicly"
              />
            </div>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>Status indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Badge variant="success">Success</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="purple">Purple</Badge>
              <Badge variant="gray">Gray</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>Table</CardTitle>
            <CardDescription>Data table with sample data</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table
              data={sampleData}
              columns={columns}
              onRowClick={(item) => console.log('Clicked:', item)}
            />
          </CardContent>
        </Card>

        {/* Empty State */}
        <Card>
          <CardHeader>
            <CardTitle>Empty State</CardTitle>
            <CardDescription>Display when there's no data</CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<Package className="w-8 h-8 text-gray-400" />}
              title="No products found"
              description="Get started by adding your first product to the inventory"
              action={<Button leftIcon={<Plus className="w-4 h-4" />}>Add Product</Button>}
            />
          </CardContent>
        </Card>

        {/* Skeleton Loaders */}
        <Card>
          <CardHeader>
            <CardTitle>Skeleton Loaders</CardTitle>
            <CardDescription>Loading placeholders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Text Skeleton</h3>
                <SkeletonText lines={4} />
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Card Skeleton</h3>
                <SkeletonCard />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Modal */}
        <Card>
          <CardHeader>
            <CardTitle>Modal</CardTitle>
            <CardDescription>Popup dialog</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
            <Modal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              title="Sample Modal"
              description="This is a modal dialog"
              size="md"
            >
              <p className="text-gray-700">
                Modal content goes here. You can put any content inside the modal.
              </p>
              <ModalFooter>
                <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsModalOpen(false)}>
                  Confirm
                </Button>
              </ModalFooter>
            </Modal>
          </CardContent>
        </Card>

        {/* Loaders */}
        <Card>
          <CardHeader>
            <CardTitle>Loaders</CardTitle>
            <CardDescription>Loading spinners</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <Loader size="sm" />
                <p className="text-sm mt-2">Small</p>
              </div>
              <div className="text-center">
                <Loader size="md" />
                <p className="text-sm mt-2">Medium</p>
              </div>
              <div className="text-center">
                <Loader size="lg" />
                <p className="text-sm mt-2">Large</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
