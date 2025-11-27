import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MockResources } from '../../utils/MockResources'; 

// CRITICAL: We need this file to ensure styles work when the component is rendered separately
import styles from './LearningPage.module.css'; 

const ResourceDetailPage = () => {
    // Get the dynamic ID from the URL
    const { resourceId } = useParams();

    // Convert the URL parameter to a Number
    const idToFind = Number(resourceId); 

    // Find the resource
    const resource = MockResources.find(r => r.id === idToFind);

    if (!resource) {
        return (
            <div className={`${styles.container} ${styles.detailContainer}`}>
                <h1>Resource Not Found</h1>
                <Link to="/learn" className={styles.contentLink}>&larr; Back to Library</Link>
            </div>
        );
    }
    
    // Check if the resource is a Quiz AND has the necessary data array
    const isQuiz = resource.type === 'Quiz' && Array.isArray(resource.quizData) && resource.quizData.length > 0;
    
    // State for Quiz functionality
    const [quizResults, setQuizResults] = useState(isQuiz ? Array(resource.quizData.length).fill(null) : null);
    const [score, setScore] = useState(null);

    // Handles user selecting an answer
    const handleAnswerSelect = (questionIndex, selectedIndex) => {
        if (score !== null) return; 
        const newResults = [...quizResults];
        newResults[questionIndex] = selectedIndex;
        setQuizResults(newResults);
    };

    // Submits the quiz and calculates the score
    const handleSubmitQuiz = () => {
        if (quizResults.some(r => r === null)) { alert("Please answer all questions before submitting."); return; }
        let correctCount = 0;
        resource.quizData.forEach((q, index) => {
            if (quizResults[index] === q.correctAnswerIndex) { correctCount++; }
        });
        setScore(correctCount);
    };

    // --- RENDER LOGIC ---

    const renderQuiz = () => (
        <div className={styles.quizContainer}>
            <h3 className={styles.quizHeader}>Knowledge Check: {resource.title}</h3>

            {(resource.quizData || []).map((q, qIndex) => (
                <div key={qIndex} className={styles.questionCard}>
                    <p className={styles.questionText}>{qIndex + 1}. {q.question}</p>
                    
                    {(q.options || []).map((option, oIndex) => {
                        const isSelected = quizResults[qIndex] === oIndex;
                        const isAnswered = score !== null;
                        
                        let optionClass = styles.quizOption;

                        if (isAnswered) {
                            if (oIndex === q.correctAnswerIndex) { optionClass += ` ${styles.correctAnswer}`; } 
                            else if (isSelected) { optionClass += ` ${styles.wrongAnswer}`; }
                        } else if (isSelected) {
                             optionClass += ` ${styles.selectedAnswer}`;
                        }


                        return (
                            <div 
                                key={oIndex} 
                                onClick={!isAnswered ? () => handleAnswerSelect(qIndex, oIndex) : undefined}
                                className={optionClass}
                            >
                                <span className={styles.optionLetter}>{String.fromCharCode(65 + oIndex)}.</span>
                                {option}
                            </div>
                        );
                    })}
                </div>
            ))}
            
            {score === null ? (
                <button onClick={handleSubmitQuiz} className={styles.quizSubmitButton}>
                    Submit Quiz
                </button>
            ) : (
                <div className={styles.quizResultBox}>
                    <h4 className={score === resource.quizData.length ? styles.quizScoreSuccess : styles.quizScoreFail}>
                        Quiz Completed! Score: {score} out of {resource.quizData.length}
                    </h4>
                    <p>Review the highlighted correct answers above.</p>
                </div>
            )}
        </div>
    );

    const renderDefaultContent = () => {
        const isGuide = resource.type === 'Guide';
        const contentLabel = isGuide ? 'Full Guide Content' : `${resource.type} Link/Reference`;
        const mainContent = resource.longContent || resource.contentLink || 'Content link not provided. See description for summary.';

        return (
            <div className={styles.defaultContentBox}>
                <h3 className={styles.contentLabel}>{contentLabel}</h3>
                <p className={styles.mainContentText}>
                    {mainContent}
                </p>
                
                {resource.contentLink && (
                    <a href={resource.contentLink} target="_blank" rel="noopener noreferrer" className={styles.contentLink}>
                        {resource.type === 'Video' ? 'Watch Video' : 'View Document'}
                    </a>
                )}
            </div>
        );
    };
    
    return (
        <div className={`${styles.container} ${styles.detailContainer}`}>
            
            <Link to="/learn" className={styles.backLink}>&larr; Back to Library</Link>
            <h1 className={styles.detailTitle}>{resource.title}</h1>
            <p className={styles.detailSubtitle}>Summary: {resource.description}</p>
            <p className={styles.detailMeta}>Type: {resource.type} | Applies to: {resource.businessType}</p>
            
            {isQuiz ? renderQuiz() : renderDefaultContent()}
            
            <Link to="/plan" className={styles.primaryButton}>
                Start Improvement Plan based on this Resource
            </Link>
        </div>
    );
};

export default ResourceDetailPage;