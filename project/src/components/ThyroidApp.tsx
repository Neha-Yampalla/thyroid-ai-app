import React, { useEffect, useState } from 'react';
import { Activity, Brain, FileText, Pill, User, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FileUpload } from './FileUpload';
import { PatientInfo, PatientProfileForm } from './PatientInfo';
// import { DosageRecommendation } from './DosageRecommendation';
import { ReportSummary } from './ReportSummary';
import { SavedReports } from './SavedReports';
import { useMedicalAnalysis } from '../hooks/useMedicalAnalysis';
import { calculateLevothyroxineDose } from '../utils/calculators/dosageCalculator';
import { DosageResultPage } from './DosageResultPage';
import SettingsPanel from './SettingsPanel';
import { useAuth } from '../hooks/useAuth';
import { DataLogger } from '../utils/dataLogger';
import { buildReportSummary, queueReportSummary, scheduleBackgroundSync } from '../utils/reportSync';

const ThyroidApp: React.FC = () => {
  const {
    isProcessing,
    error,
    report: medicalReport,
    // recommendation: dosageRecommendation,
    condition,
    analyzeFile,
    // loadReport,
    saveReport,
    resetAnalysis,
    loadSavedReports
  } = useMedicalAnalysis();

  const { user } = useAuth();
  const navigate = useNavigate();
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [showSavedReports, setShowSavedReports] = useState(false);
  const [profileResult, setProfileResult] = useState<{
    profile: any;
    dose: { dose: number; symptomAlert?: string } | null;
    error?: string;
  } | null>(null);
  // Start background sync attempts when app mounts
  useEffect(() => {
    scheduleBackgroundSync();
  }, []);


  // (removed unused helper getUpdatedMedicalReport)

  // Helper to generate detailed clinical reasoning
  function getDetailedClinicalReasoning(profile: any, doseResult: any) {
    const conditionsSummary = doseResult?.medicalConditionsSummary;
    if (conditionsSummary && conditionsSummary !== "None") {
      return `Personalized dose calculated based on patient profile: weight (${profile.weightKg}kg), age (${profile.age}y), gender (${profile.gender}), and comorbidities: ${conditionsSummary}.`;
    } else {
      return `Personalized dose calculated based on patient profile: weight (${profile.weightKg}kg), age (${profile.age}y), gender (${profile.gender}), and medical conditions.`;
    }
  }

  // Helper to create MedicalReport from manual form profile
  function createMedicalReportFromProfile(profile: any): import('../types/medical').MedicalReport {
    // Convert date from YYYY-MM-DD format to readable format
    const formatDate = (dateStr: string | null) => {
      if (!dateStr) return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
      try {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
      } catch {
        return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
      }
    };

    return {
      patientInfo: {
        name: profile.name || null,
        age: profile.age,
        gender: profile.gender === 'male' ? 'Male' : profile.gender === 'female' ? 'Female' : null,
        date: formatDate(profile.reportDate)
      },
      tests: {
        TSH: profile.currentTSH ? {
          label: 'TSH',
          value: profile.currentTSH,
          units: 'mIU/L',
          refRange: { low: 0.4, high: 4.5 },
          status: profile.currentTSH > 4.5 ? 'high' : profile.currentTSH < 0.4 ? 'low' : 'normal'
        } : undefined
      },
      rawText: `Manual entry - ${profile.name || 'Patient'} - ${profile.reportDate || 'Today'}`
    };
  }

  // Prefill profile from extracted data
  const extractedProfile = medicalReport ? {
    name: medicalReport.patientInfo.name ?? '',
    age: medicalReport.patientInfo.age,
    gender: (medicalReport.patientInfo.gender?.toLowerCase() === 'female'
      ? 'female'
      : medicalReport.patientInfo.gender?.toLowerCase() === 'male'
        ? 'male'
        : null) as 'male' | 'female' | null,
    currentTSH: medicalReport.tests.TSH?.value ?? null,
    reportDate: medicalReport.patientInfo.date ? 
      (() => {
        // Convert from "Jan 15, 2024" format to "2024-01-15" format for date input
        try {
          const date = new Date(medicalReport.patientInfo.date);
          return date.toISOString().split('T')[0];
        } catch {
          return new Date().toISOString().split('T')[0];
        }
      })() : new Date().toISOString().split('T')[0],
  } : {};



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Activity className="h-8 w-8 text-blue-600" />
                <Brain className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  ThyroidAI
                </h1>
                <p className="text-gray-600 mt-1">
                  AI-powered medical report analysis and treatment recommendations
                </p>
              </div>
            </div>
            
            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/saved')}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <History className="h-4 w-4" />
                <span className="text-sm">Saved Reports</span>
              </button>
              <div className="flex items-center space-x-2 text-gray-600">
                <User className="h-5 w-5" />
                <span className="text-sm">{user?.email}</span>
              </div>
              <SettingsPanel />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showSavedReports ? (
          <SavedReports 
            onBack={() => setShowSavedReports(false)}
          />
        ) : !medicalReport && !showProfileForm ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <FileUpload 
              onFileSelect={analyzeFile}
              isProcessing={isProcessing}
              error={error}
            />
            <button
              className="mt-6 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              onClick={() => setShowProfileForm(true)}
            >
              Add Manual Profile
            </button>
            
            <div className="mt-12 max-w-4xl text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                How it works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Upload PDF</h3>
                  <p className="text-gray-600 text-sm">
                    Upload your thyroid function test report in PDF format
                  </p>
                </div>
                
                <div className="p-6 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">AI Analysis</h3>
                  <p className="text-gray-600 text-sm">
                    Our AI extracts and analyzes TSH, T3, T4 values automatically
                  </p>
                </div>
                
                <div className="p-6 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Pill className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Get Recommendations</h3>
                  <p className="text-gray-600 text-sm">
                    Receive personalized dosage recommendations and treatment plans
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          profileResult ? (
            <DosageResultPage
              profile={profileResult.profile}
              dosageRecommendation={profileResult.dose}
              onBack={() => setProfileResult(null)}
            />
          ) : (
            <PatientProfileForm
              initialProfile={extractedProfile}
              onSubmit={async (profile) => {
                try {
                  const doseObj = calculateLevothyroxineDose(profile);
                  
                  // Log calculation to localStorage
                  DataLogger.logCalculation(profile, doseObj);
                  
                  // Queue lightweight summary for offline-first storage
                  try {
                    if (medicalReport) {
                      const summary = buildReportSummary(medicalReport, doseObj ? {
                        medication: 'Levothyroxine',
                        dosage: doseObj.dose,
                        unit: 'mcg',
                        frequency: 'Once daily (morning, empty stomach)',
                        reasoning: '',
                        severity: 'mild',
                        followUpWeeks: 6
                      } : null, { weightKg: profile.weightKg ?? null });
                      queueReportSummary(summary);
                    } else {
                      // For manual form entries, create a lightweight summary
                      const manualSummary = {
                        id: `manual_${Date.now()}`,
                        userId: user?.uid || '',
                        reportDate: profile.reportDate ? 
                          (() => {
                            try {
                              const date = new Date(profile.reportDate);
                              return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
                            } catch {
                              return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
                            }
                          })() : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }),
                        generatedAt: new Date().toISOString(),
                        name: profile.name || 'Manual Entry',
                        age: profile.age,
                        weightKg: profile.weightKg,
                        TSH: profile.currentTSH,
                        T3: null,
                        T4: null,
                        recommendedDose: doseObj?.dose || 0
                      };
                      queueReportSummary(manualSummary);
                    }
                  } catch (queueError) {
                    console.warn('Failed to queue report summary:', queueError);
                  }

                  // Log to Firestore if user is authenticated
                  if (user) {
                    try {
                      await DataLogger.logToFirestore(user.uid, profile, doseObj);
                    } catch (firestoreError) {
                      console.warn('Failed to log to Firestore:', firestoreError);
                      // Continue with the calculation even if Firestore logging fails
                    }
                  }
                  
                  // Do not auto-save here to avoid duplicates; let the user use Save Report button

                  setProfileResult({ profile, dose: doseObj });
                } catch (e: any) {
                  setProfileResult({ profile, dose: null, error: e.message });
                }
              }}
              onBack={() => {
                setShowProfileForm(false);
                resetAnalysis();
              }}
            />
          )
        )}

        {/* Display Results - Only show after form submission */}
        {profileResult && (
          <div className="space-y-6">
            {/* Patient Information centered below */}
            <div className="max-w-4xl mx-auto">
              <PatientInfo 
                patientInfo={medicalReport?.patientInfo || {
                  name: profileResult.profile.name,
                  age: profileResult.profile.age,
                  gender: profileResult.profile.gender === 'male' ? 'Male' : profileResult.profile.gender === 'female' ? 'Female' : null,
                  date: profileResult.profile.reportDate
                }} 
                onBack={() => setProfileResult(null)}
              />
            </div>

           
            
            {/* Removed bottom Test Results card per request */}
            
            {/* Analysis Summary */}
            <ReportSummary 
              report={medicalReport || createMedicalReportFromProfile(profileResult.profile)}
              recommendation={profileResult?.dose ? ({
                medication: 'Levothyroxine',
                dosage: profileResult.dose.dose,
                unit: 'mcg',
                frequency: 'Once daily (morning, empty stomach)',
                reasoning: `Personalized dose calculated based on patient profile: weight (${profileResult.profile.weightKg}kg), age (${profileResult.profile.age}y), gender (${profileResult.profile.gender}), and medical conditions.`,
                severity: 'mild',
                followUpWeeks: 6
              } as import('../types/medical').DosageRecommendation) : null}
              condition={condition}
            />
            
            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={async () => {
                  try {
                    const calculatedRecommendation = profileResult?.dose ? {
                      medication: 'Levothyroxine',
                      dosage: profileResult.dose.dose,
                      unit: 'mcg',
                      frequency: 'Once daily (morning, empty stomach)',
                      reasoning: getDetailedClinicalReasoning(profileResult.profile, profileResult.dose),
                      severity: 'mild',
                      followUpWeeks: 6
                    } as import('../types/medical').DosageRecommendation : null;
                    
                    // Use existing medicalReport or create one from profile
                    const reportToSave = medicalReport || createMedicalReportFromProfile(profileResult.profile);
                    
                    console.log('Attempting to save report...', { 
                      reportToSave, 
                      calculatedRecommendation, 
                      condition,
                      isManualEntry: !medicalReport,
                      profileData: profileResult.profile
                    });
                    const reportId = await saveReport(reportToSave, calculatedRecommendation, condition);
                    console.log('Report saved successfully with ID:', reportId);
                    
                    // Force refresh saved reports for manual entries
                    if (!medicalReport) {
                      console.log('Manual entry saved, refreshing saved reports...');
                      try {
                        await loadSavedReports();
                        console.log('Saved reports refreshed after manual entry');
                      } catch (refreshError) {
                        console.warn('Failed to refresh saved reports:', refreshError);
                      }
                    }
                    
                    // Show success message and option to view saved reports
                    const shouldViewReports = window.confirm('Report saved successfully! Would you like to view your saved reports now?');
                    if (shouldViewReports) {
                      setShowSavedReports(true);
                    }
                  } catch (error) {
                    console.error('Save error details:', error);
                    alert(`Failed to save report: ${error instanceof Error ? error.message : 'Unknown error'}`);
                  }
                }}
                className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-colors"
              >
                Save Report
              </button>
              <button
                onClick={() => setProfileResult(null)}
                className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition-colors"
              >
                Edit Profile
              </button>
              <button
                onClick={resetAnalysis}
                className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition-colors"
              >
                Analyze Another Report
              </button>
              <button
                onClick={() => setShowSavedReports(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                View Saved Reports
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              <strong>Disclaimer:</strong> This tool is for educational and research purposes only. 
              Always consult with qualified healthcare professionals for medical decisions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ThyroidApp;
