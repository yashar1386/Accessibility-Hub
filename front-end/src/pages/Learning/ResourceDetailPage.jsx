import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MockResources } from '../../utils/MockResources'; 
import styles from './ResourceDetailPage.module.css';


const getYoutubeEmbedUrl = (url) => {
    if (!url) return null;
    
    
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);

    if (match && match[2].length === 11) {
        
        return `https://www.youtube.com/embed/${match[2]}`;
    }
    return null;
};


const ResourceDetailPage = () => {
   
    const { resourceId } = useParams();

    
    const idToFind = Number(resourceId); 

    
    const resource = MockResources.find(r => r.id === idToFind);

    if (!resource) {
        return (
            <div className={styles.notFound}>
                <h1>Resource Not Found</h1>
                <Link to="/learn" className={styles.notFoundLink}>&larr; Back to Library</Link>
            </div>
        );
    }
    
    
    const isQuiz = resource.type === 'Quiz' && Array.isArray(resource.quizData) && resource.quizData.length > 0;
    
    
    const [quizResults, setQuizResults] = useState(isQuiz ? Array(resource.quizData.length).fill(null) : null);
    const [score, setScore] = useState(null);

    
    const handleAnswerSelect = (questionIndex, selectedIndex) => {
        if (score !== null) return; 
        const newResults = [...quizResults];
        newResults[questionIndex] = selectedIndex;
        setQuizResults(newResults);
    };

    
    const handleSubmitQuiz = () => {
    
        if (quizResults.some(r => r === null)) {
            alert("Please answer all questions before submitting.");
            return;
        }

        let correctCount = 0;
        resource.quizData.forEach((q, index) => {
            if (quizResults[index] === q.correctAnswerIndex) {
                correctCount++;
            }
        });
        setScore(correctCount);
    };

    

    const renderQuiz = () => (
        <div className={styles.quizContainer}>
            <h3 className={styles.quizTitle}>Knowledge Check: {resource.title}</h3>
            <p className={styles.quizDescription}>{resource.description}</p>
            <hr className={styles.hr} />

            {(resource.quizData || []).map((q, qIndex) => (
                <div key={qIndex} className={styles.quizCard} style={{ border: score !== null && quizResults[qIndex] === q.correctAnswerIndex ? '2px solid #00B894' : '1px solid #eee' }}>
                    <p className={styles.quizQuestion}>
                        {qIndex + 1}. {q.question}
                    </p>
                    {(q.options || []).map((option, oIndex) => {
                        const isSelected = quizResults[qIndex] === oIndex;
                        const isAnswered = score !== null;
                        
                        let style = {
                            
                            cursor: isAnswered ? 'default' : 'pointer',
                            fontWeight: isSelected ? '600' : 'normal',
                        };

                        if (isAnswered) {
                            if (oIndex === q.correctAnswerIndex) {
                                style.background = '#d4edda'; 
                                style.borderColor = '#49b954';
                            } else if (isSelected) {
                                style.background = '#f8d7da'; 
                                style.borderColor = '#d43f3f';
                            }
                        } else if (isSelected) {
                             style.background = '#e6f7ff'; 
                             style.borderColor = '#0077B6';
                        }


                        return (
                            <div 
                                key={oIndex} 
                                onClick={!isAnswered ? () => handleAnswerSelect(qIndex, oIndex) : undefined}
                                className={styles.option}
                                style={style}
                            >
                                <span className={styles.optionLabel}>
                                    {String.fromCharCode(65 + oIndex)}.
                                </span>
                                {option}
                            </div>
                        );
                    })}
                </div>
            ))}
            
            {score === null ? (
                <button 
                    onClick={handleSubmitQuiz} 
                    className={styles.submitButton}
                    style={{ opacity: quizResults.some(r => r === null) ? 0.6 : 1 }}
                >
                    Submit Quiz
                </button>
            ) : (
                <div className={styles.resultBox} style={{ background: score === resource.quizData.length ? '#d4edda' : '#f8d7da' }}>
                    <h4 className={styles.resultTitle} style={{ color: score === resource.quizData.length ? '#49b954' : '#d43f3f' }}>
                        Quiz Completed! Score: {score} out of {resource.quizData.length}
                    </h4>
                    <p className={styles.resultText}>Review the highlighted correct answers above.</p>
                </div>
            )}
        </div>
    );


    const renderDefaultContent = () => {
        const isVideo = resource.type === 'Video';
        
        const embedUrl = isVideo ? getYoutubeEmbedUrl(resource.contentLink) : null;
        const isDocument = resource.type === 'Blueprint' || resource.type === 'Case Study';
        const contentLabel = isVideo ? 'Video Training' : resource.type === 'Guide' ? 'Full Guide Content' : `${resource.type} Link/Reference`;
        const mainContent = resource.longContent || resource.contentLink || 'Content link not provided. See description for summary.';

        return (
            <div className={styles.contentBox}>
                <h3 className={styles.contentTitle}>{contentLabel}</h3>

                {embedUrl ? (
                    <div className={styles.embedWrapper}>
                        <iframe 
                            width="100%" 
                            height="100%" 
                            src={embedUrl} 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                            title={resource.title}
                            className={styles.embedIframe}
                        ></iframe>
                    </div>
                ) : (
                    <>
                        <p className={styles.preContent}>
                            {mainContent}
                        </p>

                        {(isDocument || isVideo) && resource.contentLink && (
                            <a href={resource.contentLink} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
                                {isVideo ? 'Watch on YouTube (External)' : 'View Document'}
                            </a>
                        )}
                    </>
                )}
            </div>
        );
    };
    
    return (
        <div className={styles.container}>

            <Link to="/learn" className={styles.backLink}>&larr; Back to Library</Link>
            <h1 className={styles.title}>{resource.title}</h1>
            <p className={styles.summary}>
                **Summary:** {resource.description} | Type: {resource.type}
            </p>

            {isQuiz ? renderQuiz() : renderDefaultContent()}

            <button className={styles.improvementButton}>
                Start Improvement Plan based on this Resource
            </button>

            <p className={styles.metaText}>
                Applies to: {resource.businessType} | Issue: {resource.issue}
            </p>
        </div>
    );
};

export default ResourceDetailPage;