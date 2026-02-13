/* eslint-disable @typescript-eslint/no-explicit-any */
import InterestHook from './InterestHook';
import ProblemSection from './ProblemSection';
import ConceptSection from './ConceptSection';
import CodeSection from './CodeSection';
import WhyThisExists from './WhyThisExists';
import UnderTheHood from './UnderTheHood';
import ThinkingQuestion from './ThinkingQuestion';
import InteractivePlayground from './InteractivePlayground';

const LessonContent = ({ concept = 'variable' }) => {
    return (
        <div className="w-full">
            {/* Step 1: Interest Hook */}
            <InterestHook concept={concept} />

            {/* Step 2: The Problem */}
            <ProblemSection concept={concept} />

            {/* Step 3: The Concept */}
            <ConceptSection concept={concept} />

            {/* Step 4: The Code */}
            <CodeSection concept={concept} />

            {/* Step 5: Why This Exists (MANDATORY) */}
            <WhyThisExists concept={concept} />

            {/* Step 6: Under the Hood (Toggle) */}
            <UnderTheHood concept={concept} />

            {/* Step 7: Make Student Think */}
            <ThinkingQuestion concept={concept} />

            {/* Step 8: Interactive Playground */}
            <InteractivePlayground concept={concept} />
        </div>
    );
};

export default LessonContent;
