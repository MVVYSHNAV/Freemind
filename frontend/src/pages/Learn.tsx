import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import SidePanel from '../components/SidePanel/SidePanel';
import LessonContent from '../components/LessonContent/LessonContent';
import useLearningStore from '../store/useLearningStore';
import { getCourses, getUserEnrollments, getUserProgress } from '../services/lmsService';

const Learn = () => {
    const { lessonId } = useParams();
    const {
        auth,
        lmsData,
        setCourses,
        setEnrollments,
        setCurrentLesson,
        ui,
        setLoading,
        setError,
        clearError
    } = useLearningStore();

    const [loadingData, setLoadingData] = useState(true);

    // Fetch LMS data on mount
    useEffect(() => {
        const fetchLMSData = async () => {
            if (!auth.user) return;

            setLoadingData(true);
            clearError();

            try {
                // Fetch courses and enrollments in parallel
                const [coursesData, enrollmentsData] = await Promise.all([
                    getCourses(),
                    getUserEnrollments(auth.user.username),
                ]);

                setCourses(coursesData);
                setEnrollments(enrollmentsData);

                // If user has enrollments, fetch progress for first enrolled course
                if (enrollmentsData.length > 0) {
                    const firstCourse = enrollmentsData[0].course;
                    const progressData = await getUserProgress(auth.user.username, firstCourse);
                    console.log('User progress:', progressData);
                }
            } catch (error) {
                console.error('Error fetching LMS data:', error);
                setError(error.message || 'Failed to load courses');
            } finally {
                setLoadingData(false);
            }
        };

        fetchLMSData();
    }, [auth.user, setCourses, setEnrollments, setError, clearError]);

    useEffect(() => {
        // Set current lesson based on URL param or default
        const concept = lessonId || 'variable';
        setCurrentLesson({ id: concept, title: 'Variables' });
    }, [lessonId, setCurrentLesson]);

    const handleLessonSelect = (selectedLessonId) => {
        console.log('Selected lesson:', selectedLessonId);
        // In production: navigate to /learn/:lessonId
        // and fetch new lesson data
    };

    // Mock lesson metadata (will be replaced with LMS data)
    const currentLessonMetadata = {
        why: "Variables are the foundation of all programming. Without them, computers can't remember anything!",
        realWorld: [
            "Every app stores data in variables",
            "Banking apps track your balance",
            "Games track score and health",
        ],
        futureConcepts: [
            "Functions need variables",
            "Loops use variables",
            "Objects organize variables",
        ],
    };

    // Show loading state
    if (loadingData) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
                    <p className="text-foreground text-lg">Loading courses...</p>
                </div>
            </div>
        );
    }

    // Show error state
    if (ui.error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background">
                <div className="text-center max-w-md">
                    <div className="text-6xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Error Loading Data</h2>
                    <p className="text-muted-foreground mb-4">{ui.error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    // Show message if no courses available
    if (lmsData.courses.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background">
                <div className="text-center max-w-md">
                    <div className="text-6xl mb-4">📚</div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">No Courses Available</h2>
                    <p className="text-muted-foreground">
                        There are no published courses in Frappe LMS yet. Please create a course in the LMS admin panel.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <MainLayout
            sidePanel={
                <SidePanel
                    onLessonSelect={handleLessonSelect}
                    currentLessonMetadata={currentLessonMetadata}
                />
            }
        >
            <LessonContent concept={lessonId || 'variable'} />
        </MainLayout>
    );
};

export default Learn;
