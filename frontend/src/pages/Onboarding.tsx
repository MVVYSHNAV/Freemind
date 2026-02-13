import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useLearningStore from '../store/useLearningStore';
import { getAvailableInterests } from '../utils/interestAdapter';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import LogoutButton from '../components/LogoutButton';
import { createOrUpdateCustomer } from '../services/customerService';

const Onboarding = () => {
    const navigate = useNavigate();
    const { updateStudentInterests, updateStudentLanguage, setStudent, setLoading, setError } = useLearningStore();
    const [step, setStep] = useState(1);
    const [selectedInterest, setSelectedInterest] = useState(null);
    const [selectedLanguage, setSelectedLanguage] = useState('javascript');
    const [studentName, setStudentName] = useState('');
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    const interests = getAvailableInterests();

    const languages = [
        { id: 'javascript', name: 'JavaScript', icon: '🟨' },
        { id: 'python', name: 'Python', icon: '🐍' },
    ];

    const handleNext = async () => {
        if (step === 1 && !studentName) return;
        if (step === 2 && !selectedInterest) return;
        if (step === 3 && !selectedLanguage) return;

        if (step < 3) {
            setStep(step + 1);
        } else {
            // Save to backend and navigate
            setSaving(true);
            setSaveError(null);

            try {
                // Create or update customer in backend
                const customer = await createOrUpdateCustomer({
                    customer_name: studentName,
                    customer_type: 'Individual',
                    custom_interests: selectedInterest,
                    custom_language_preference: selectedLanguage,
                });

                // Save to store
                setStudent({
                    id: customer.name, // Use backend customer ID
                    name: studentName,
                    interests: [selectedInterest],
                    language: selectedLanguage as 'javascript' | 'python',
                });
                updateStudentInterests([selectedInterest]);
                updateStudentLanguage(selectedLanguage as 'javascript' | 'python');

                // Navigate to learn page
                navigate('/learn');
            } catch (error: any) {
                console.error('Failed to save student data:', error);
                setSaveError(error.message || 'Failed to save your information. Please try again.');
            } finally {
                setSaving(false);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 flex items-center justify-center p-4">
            {/* Logout button in top-right corner */}
            <div className="absolute top-4 right-4">
                <LogoutButton />
            </div>

            <div className="w-full max-w-2xl">
                {/* Progress Indicator */}
                <div className="mb-8">
                    <div className="flex items-center justify-center space-x-4">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className="flex items-center">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${s === step
                                        ? 'bg-primary text-primary-foreground scale-110'
                                        : s < step
                                            ? 'bg-primary/80 text-primary-foreground'
                                            : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                                        }`}
                                >
                                    {s}
                                </div>
                                {s < 3 && (
                                    <div
                                        className={`w-16 h-1 mx-2 ${s < step ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'
                                            }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <Card className="animate-fade-in shadow-2xl">
                    {/* Step 1: Name */}
                    {step === 1 && (
                        <>
                            <CardHeader className="text-center">
                                <CardTitle className="text-4xl mb-2">Welcome to FreeMind! 🧠</CardTitle>
                                <CardDescription className="text-lg">
                                    Let's start your learning journey
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2">What should we call you?</label>
                                    <input
                                        type="text"
                                        value={studentName}
                                        onChange={(e) => setStudentName(e.target.value)}
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                        autoFocus
                                    />
                                </div>
                                {saveError && (
                                    <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                                        <p className="text-sm text-red-800 dark:text-red-200">{saveError}</p>
                                    </div>
                                )}
                                <Button
                                    onClick={handleNext}
                                    disabled={!studentName}
                                    className="w-full py-6 text-lg"
                                    size="lg"
                                >
                                    Continue →
                                </Button>
                            </CardContent>
                        </>
                    )}

                    {/* Step 2: Interest Selection */}
                    {step === 2 && (
                        <>
                            <CardHeader className="text-center">
                                <CardTitle className="text-3xl mb-2">
                                    What are you passionate about, {studentName}? 🌟
                                </CardTitle>
                                <CardDescription className="text-base">
                                    We'll use this to make programming relatable to YOU
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {interests.map((interest) => (
                                        <button
                                            key={interest.id}
                                            onClick={() => setSelectedInterest(interest.id)}
                                            className={`p-6 rounded-xl border-2 text-left transition-all hover:scale-105 ${selectedInterest === interest.id
                                                ? 'border-primary bg-primary/5 shadow-lg'
                                                : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
                                                }`}
                                        >
                                            <div className="text-4xl mb-3">{interest.emoji}</div>
                                            <h3 className="text-xl font-semibold mb-1">{interest.name}</h3>
                                            <p className="text-sm text-muted-foreground">{interest.description}</p>
                                        </button>
                                    ))}
                                </div>
                                <div className="flex space-x-3">
                                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                                        ← Back
                                    </Button>
                                    <Button
                                        onClick={handleNext}
                                        disabled={!selectedInterest}
                                        className="flex-1"
                                    >
                                        Continue →
                                    </Button>
                                </div>
                            </CardContent>
                        </>
                    )}

                    {/* Step 3: Language Selection */}
                    {step === 3 && (
                        <>
                            <CardHeader className="text-center">
                                <CardTitle className="text-3xl mb-2">
                                    Which language do you want to learn? 💻
                                </CardTitle>
                                <CardDescription className="text-base">
                                    Don't worry, the concepts work in any language!
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.id}
                                            onClick={() => setSelectedLanguage(lang.id)}
                                            className={`p-8 rounded-xl border-2 text-center transition-all hover:scale-105 ${selectedLanguage === lang.id
                                                ? 'border-primary bg-primary/5 shadow-lg'
                                                : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
                                                }`}
                                        >
                                            <div className="text-5xl mb-3">{lang.icon}</div>
                                            <h3 className="text-2xl font-semibold">{lang.name}</h3>
                                        </button>
                                    ))}
                                </div>
                                <div className="flex space-x-3">
                                    <Button variant="outline" onClick={() => setStep(2)} className="flex-1" disabled={saving}>
                                        ← Back
                                    </Button>
                                    <Button
                                        onClick={handleNext}
                                        disabled={!selectedLanguage || saving}
                                        className="flex-1"
                                        size="lg"
                                    >
                                        {saving ? 'Saving...' : 'Start Learning! 🚀'}
                                    </Button>
                                </div>
                                {saveError && (
                                    <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mt-3">
                                        <p className="text-sm text-red-800 dark:text-red-200">{saveError}</p>
                                    </div>
                                )}
                            </CardContent>
                        </>
                    )}
                </Card>

                <p className="text-center text-sm text-muted-foreground mt-6">
                    FreeMind teaches you to <strong>think</strong>, not memorize
                </p>
            </div>
        </div >
    );
};

export default Onboarding;
