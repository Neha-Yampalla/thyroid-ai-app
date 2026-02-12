# ThyroidAI - Medical Report PDF Parser with Thyroid Dosage Predictor

A comprehensive AI-powered application for parsing medical reports and providing thyroid dosage recommendations with user authentication and cloud data storage.

## 🚀 Features

### Authentication & User Management
- **Secure Sign Up/Login**: Email/password authentication with Firebase
- **Google OAuth**: One-click sign-in with Google accounts
- **Email Verification**: Automatic email verification for new accounts
- **User Profiles**: Personalized user experience with cloud data storage

### PDF Processing
- Drag-and-drop PDF upload
- Comprehensive file validation
- Text extraction using PDF.js
- Error handling and user feedback

### Medical Data Extraction
- Advanced regex patterns for thyroid tests (TSH, T3, T4, FT3, FT4)
- Patient information extraction (name, age, gender, date)
- Reference range detection and status determination
- Flexible pattern matching for various report formats

### Dosage Prediction
- Evidence-based calculations for hypothyroidism (Levothyroxine)
- Hyperthyroidism treatment recommendations (Methimazole)
- Age and weight-based adjustments
- Severity classification with appropriate follow-up schedules

### Cloud Data Storage
- **Secure Storage**: All medical reports stored securely in Firebase Firestore
- **Report History**: Access and manage all your previous analyses
- **Data Persistence**: Never lose your medical data with cloud backup
- **Cross-Device Access**: Access your reports from any device

### User Interface
- Clean, responsive design with Tailwind CSS
- Color-coded test results with status indicators
- Detailed treatment recommendations
- Downloadable analysis summaries
- Loading states and error handling

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── LandingPage.tsx  # Landing page with sign up
│   ├── AuthForm.tsx     # Authentication forms
│   ├── ThyroidApp.tsx  # Main application component
│   ├── SavedReports.tsx # Saved reports management
│   ├── FileUpload.tsx  # PDF upload interface
│   ├── PatientInfo.tsx # Patient information display
│   ├── TestResults.tsx # Test results visualization
│   ├── DosageRecommendation.tsx # Treatment recommendations
│   └── ReportSummary.tsx # Analysis summary and export
├── firebase/            # Firebase configuration
│   └── config.ts       # Firebase setup
├── hooks/               # Custom React hooks
│   ├── useAuth.ts      # Authentication state management
│   └── useMedicalAnalysis.ts # Medical analysis with cloud storage
├── services/            # External services
│   └── FirestoreService.ts # Cloud data storage
├── types/               # TypeScript type definitions
│   └── medical.ts      # Medical data types
├── utils/               # Utility functions
│   ├── analyzers/      # Analysis utilities
│   ├── calculators/    # Calculation utilities
│   ├── extractors/     # Data extraction utilities
│   ├── formatters/     # Data formatting utilities
│   ├── regex/          # Regular expression patterns
│   └── validators/     # Validation utilities
└── App.tsx             # Main application with routing
```

## 🔧 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Firebase project (for authentication and cloud storage)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd thyroid-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication and Firestore Database
   - Copy your Firebase config to `src/firebase/config.ts`

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Usage

### For New Users
1. **Sign Up**: Create an account with email/password or Google OAuth
2. **Verify Email**: Check your inbox and click the verification link
3. **Sign In**: Log in to access the application

### For Existing Users
1. **Sign In**: Use your existing credentials
2. **Access Reports**: View your saved medical reports
3. **Upload New Reports**: Analyze new thyroid function tests

### Analyzing Reports
1. **Upload PDF**: Drag and drop or click to upload a medical report PDF
2. **Automatic Analysis**: The system extracts patient info and test results
3. **View Results**: Review parsed data, test results, and recommendations
4. **Save to Cloud**: Reports are automatically saved to your account
5. **Download Summary**: Export a comprehensive analysis report

## 🔐 Security & Privacy

- **HIPAA-Compliant**: Follows healthcare data protection standards
- **Encrypted Storage**: All data encrypted in transit and at rest
- **User Authentication**: Secure Firebase Authentication
- **Data Isolation**: Each user's data is completely isolated
- **No Data Sharing**: Your medical data is never shared without consent

## 🛠️ Development

### Adding New Features
1. **Authentication**: Modify `src/hooks/useAuth.ts`
2. **Data Storage**: Update `src/services/FirestoreService.ts`
3. **UI Components**: Add components in `src/components/`
4. **Medical Logic**: Extend utilities in `src/utils/`

### Environment Variables
Create a `.env.local` file for sensitive configuration:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```

## 📝 Notes

- All medical recommendations are for educational purposes only
- Always consult healthcare professionals for medical decisions
- The system uses evidence-based guidelines but individual factors may vary
- Regular monitoring and follow-up are essential for thyroid management
- Email verification is required for account activation

## 🔄 Future Expansion

The modular structure makes it easy to:
- Add new test types (lipid panels, diabetes markers, etc.)
- Integrate with external medical APIs
- Add new output formats (PDF reports, etc.)
- Implement advanced analytics and trends
- Add multi-language support
- Integrate with wearable devices

## 📄 License

This project is for educational and research purposes. Please ensure compliance with local healthcare regulations before use in clinical settings.