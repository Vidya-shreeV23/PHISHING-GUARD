import React from 'react';
import { Link, FileUp, Mail } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface AnalysisFormProps {
  onAnalyze: () => void;
  isLoading: boolean;
}

const AnalysisForm: React.FC<AnalysisFormProps> = ({ onAnalyze, isLoading }) => {
  const renderTabContent = (placeholder: string) => (
    <CardContent className="pt-6">
      <div className="flex flex-col sm:flex-row gap-2">
        <Input type="text" placeholder={placeholder} className="flex-grow" />
        <Button onClick={onAnalyze} disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? 'Analyzing...' : 'Analyze'}
        </Button>
      </div>
    </CardContent>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>New Analysis</CardTitle>
        <CardDescription>Select an indicator type and provide the data to analyze.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="url">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="url"><Link className="w-4 h-4 mr-2" />URL</TabsTrigger>
            <TabsTrigger value="file"><FileUp className="w-4 h-4 mr-2" />File</TabsTrigger>
            <TabsTrigger value="email"><Mail className="w-4 h-4 mr-2" />Email</TabsTrigger>
          </TabsList>
          <TabsContent value="url">{renderTabContent("e.g., https://evil-site.com/login")}</TabsContent>
          <TabsContent value="file">{renderTabContent("Drag & drop a file or provide a hash")}</TabsContent>
          <TabsContent value="email">{renderTabContent("Drag & drop an .eml file or paste headers")}</TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default AnalysisForm;
