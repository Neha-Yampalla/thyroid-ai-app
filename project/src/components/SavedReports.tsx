import React, { useEffect } from 'react';
import { FileText, Calendar, User, ArrowLeft, Pill, RefreshCw } from 'lucide-react';
import { useMedicalAnalysis } from '../hooks/useMedicalAnalysis';

interface SavedReportsProps {
  onBack?: () => void;
}

export const SavedReports: React.FC<SavedReportsProps> = ({ onBack }) => {
  const { savedReports, loadingReports, loadSavedReports } = useMedicalAnalysis();
  
  // Debug logging
  console.log('SavedReports - savedReports:', savedReports);
  console.log('SavedReports - loadingReports:', loadingReports);

  const mergeLocalReports = (cloud: any[]) => {
    try {
      const local = JSON.parse(localStorage.getItem('saved_reports_local') || '[]');
      return [...local.map((r: any) => ({ ...r, isLocal: true })), ...cloud];
    } catch {
      return cloud;
    }
  };

  useEffect(() => {
    loadSavedReports();
  }, [loadSavedReports]);

  const handleRefresh = () => {
    console.log('Manual refresh triggered');
    loadSavedReports();
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Unknown';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };


  const renderTestResults = (testResults: any) => {
    if (!testResults) return <span className="text-gray-500">No test data</span>;
    
    const testItems = [];
    if (testResults.TSH) testItems.push(`TSH: ${testResults.TSH.value} ${testResults.TSH.units || 'mIU/L'}`);
    if (testResults.T3) testItems.push(`T3: ${testResults.T3.value} ${testResults.T3.units || 'ng/dl'}`);
    if (testResults.T4) testItems.push(`T4: ${testResults.T4.value} ${testResults.T4.units || 'μg/dl'}`);
    if (testResults.FT3) testItems.push(`FT3: ${testResults.FT3.value} ${testResults.FT3.units || 'pg/ml'}`);
    if (testResults.FT4) testItems.push(`FT4: ${testResults.FT4.value} ${testResults.FT4.units || 'ng/dl'}`);
    
    return (
      <div className="text-sm text-gray-600">
        {testItems.length > 0 ? testItems.join(' • ') : 'No test data'}
      </div>
    );
  };

  const renderDosageRecommendation = (recommendation: any) => {
    if (!recommendation) return <span className="text-gray-500">No recommendation</span>;
    
    return (
      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <Pill className="h-4 w-4 text-blue-500" />
        <span>
          {Math.round(Number(recommendation.dosage))}
        </span>
      </div>
    );
  };

  if (loadingReports) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-blue-600" />
            Saved Reports
          </h2>
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back</span>
            </button>
          )}
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="ml-3 text-gray-600">Loading reports...</span>
        </div>
      </div>
    );
  }

  const combined = mergeLocalReports(savedReports);

  if (loadingReports) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="h-6 w-6 animate-spin text-blue-600 mr-2" />
          <span className="text-gray-600">Loading saved reports...</span>
        </div>
      </div>
    );
  }

  if (combined.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-blue-600" />
            Saved Reports
          </h2>
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back</span>
            </button>
          )}
        </div>
        <div className="text-center py-8">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No saved reports yet.</p>
          <p className="text-gray-400 text-sm mt-1">Upload and analyze a PDF to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center">
          <FileText className="h-5 w-5 mr-2 text-blue-600" />
          Saved Reports ({savedReports.length})
        </h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleRefresh}
            disabled={loadingReports}
            className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loadingReports ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back</span>
            </button>
          )}
        </div>
      </div>
      
      <div className="space-y-4">
        {combined.map((report) => (
          <div
            key={report.id}
            className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="space-y-3">
              {/* Patient Name and Date */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-gray-800">
                  <User className="h-4 w-4" />
                  <span className="font-medium text-lg">
                    {report.patientInfo.name || 'Unknown Patient'}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">
                    {report.createdAt?.toDate ? formatDate(report.createdAt) : (report.createdAt ? new Date(report.createdAt).toLocaleString() : 'Unknown')}
                  </span>
                </div>
              </div>
              
              {/* Age and Gender */}
              <div className="text-sm text-gray-600">
                <span className="font-medium">Age:</span> {report.patientInfo.age || 'N/A'} years
                <span className="mx-2">•</span>
                <span className="font-medium">Gender:</span> {report.patientInfo.gender || 'N/A'}
              </div>
              
              {/* Test Results */}
              <div>
                <span className="font-medium text-sm text-gray-700">Test Results:</span>
                <div className="mt-1">
                  {renderTestResults(report.testResults)}
                </div>
              </div>
              
              {/* Dosage Recommendation */}
              <div>
                <span className="font-medium text-sm text-gray-700">Recommended Dosage:</span>
                <div className="mt-1">
                  {renderDosageRecommendation((report as any).dosageRecommendation || (report as any).recommendation)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
