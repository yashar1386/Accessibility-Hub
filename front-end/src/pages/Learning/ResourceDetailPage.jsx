import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MockResources } from '../../utils/MockResources'; 

// Helper function to extract YouTube ID and generate the embed URL
const getYoutubeEmbedUrl = (url) => {
    if (!url) return null;
    
    // Regular expression to find standard YouTube IDs (v= or embed/)
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);

    if (match && match[2].length === 11) {
        // Return the secure embed format
        return `https://www.youtube.com/embed/${match[2]}`;
    }
    return null;
};


const ResourceDetailPage = () => {
    // Get the dynamic ID from the URL
    const { resourceId } = useParams();

    // Convert the URL parameter to a Number
    const idToFind = Number(resourceId); 

    // Find the resource
    const resource = MockResources.find(r => r.id === idToFind);

    if (!resource) {
        return (
            <div style={{ padding: '30px', textAlign: 'center' }}>
                <h1>Resource Not Found</h1>
                <Link to="/learn" style={{ color: '#0077B6', textDecoration: 'none', fontWeight: 'bold' }}>&larr; Back to Library</Link>
            </div>
        );
    }
    
    // CRITICAL FIX: Robust check for Quiz data presence
    const isQuiz = resource.type === 'Quiz' && Array.isArray(resource.quizData) && resource.quizData.length > 0;
    
    // State for Quiz functionality
    const [quizResults, setQuizResults] = useState(isQuiz ? Array(resource.quizData.length).fill(null) : null);
    const [score, setScore] = useState(null);

    // Handles user selecting an answer
    const handleAnswerSelect = (questionIndex, selectedIndex) => {
        if (score !== null) return; // Prevent changing answers after submission
        const newResults = [...quizResults];
        newResults[questionIndex] = selectedIndex;
        setQuizResults(newResults);
    };

    // Submits the quiz and calculates the score
    const handleSubmitQuiz = () => {
        // Simple check to ensure all questions were attempted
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

    // --- RENDER LOGIC ---

    const renderQuiz = () => (
        <div style={{ maxWidth: '700px', margin: '20px auto', padding: '20px', background: '#eef2f7', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h3 style={{ color: '#0077B6', marginTop: 0 }}>Knowledge Check: {resource.title}</h3>
            <p style={{ fontSize: '0.9em', color: '#444' }}>{resource.description}</p>
            <hr style={{ margin: '20px 0' }} />

            {(resource.quizData || []).map((q, qIndex) => (
                <div key={qIndex} style={{ marginBottom: '25px', padding: '15px', background: 'white', border: score !== null && quizResults[qIndex] === q.correctAnswerIndex ? '2px solid #00B894' : '1px solid #eee', borderRadius: '6px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontWeight: 'bold', margin: '0 0 10px 0', color: '#1E272E' }}>
                        {qIndex + 1}. {q.question}
                    </p>
                    {(q.options || []).map((option, oIndex) => {
                        const isSelected = quizResults[qIndex] === oIndex;
                        const isAnswered = score !== null;
                        
                        let style = { 
                            padding: '10px', 
                            cursor: isAnswered ? 'default' : 'pointer', 
                            borderRadius: '4px', 
                            border: '1px solid #ccc', 
                            margin: '8px 0',
                            transition: 'all 0.1s ease',
                            fontWeight: isSelected ? '600' : 'normal',
                        };

                        if (isAnswered) {
                            if (oIndex === q.correctAnswerIndex) {
                                style.background = '#d4edda'; // Green for correct answer
                                style.borderColor = '#49b954';
                            } else if (isSelected) {
                                style.background = '#f8d7da'; // Red for wrong selected answer
                                style.borderColor = '#d43f3f';
                            }
                        } else if (isSelected) {
                             style.background = '#e6f7ff'; // Light blue when selected
                             style.borderColor = '#0077B6';
                        }


                        return (
                            <div 
                                key={oIndex} 
                                onClick={!isAnswered ? () => handleAnswerSelect(qIndex, oIndex) : undefined}
                                style={style}
                            >
                                <span style={{ marginRight: '10px' }}>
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
                    style={{ padding: '10px 20px', backgroundColor: '#0077B6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'block', width: '100%', opacity: quizResults.some(r => r === null) ? 0.6 : 1 }}
                >
                    Submit Quiz
                </button>
            ) : (
                <div style={{ textAlign: 'center', padding: '20px', background: score === resource.quizData.length ? '#d4edda' : '#f8d7da', borderRadius: '6px' }}>
                    <h4 style={{ color: score === resource.quizData.length ? '#49b954' : '#d43f3f', margin: 0 }}>
                        Quiz Completed! Score: {score} out of {resource.quizData.length}
                    </h4>
                    <p style={{ fontSize: '0.9em', color: '#444', margin: '5px 0 0 0' }}>Review the highlighted correct answers above.</p>
                </div>
            )}
        </div>
    );

    // This is the fallback content render
    const renderDefaultContent = () => {
        const isVideo = resource.type === 'Video';
        // Attempt to get the embed URL if it's a video
        const embedUrl = isVideo ? getYoutubeEmbedUrl(resource.contentLink) : null;
        const isDocument = resource.type === 'Blueprint' || resource.type === 'Case Study';
        const contentLabel = isVideo ? 'Video Training' : resource.type === 'Guide' ? 'Full Guide Content' : `${resource.type} Link/Reference`;
        const mainContent = resource.longContent || resource.contentLink || 'Content link not provided. See description for summary.';

        return (
            <div style={{ padding: '20px', borderLeft: '4px solid #00B894', background: '#f0fff7', marginTop: '30px', borderRadius: '4px' }}>
                <h3 style={{ color: '#1E272E', marginTop: 0 }}>{contentLabel}</h3>
                
                {/* --- VIDEO EMBED LOGIC (Using inline responsive styles) --- */}
                {embedUrl ? (
                    <div 
                        style={{ 
                            overflow: 'hidden', 
                            paddingBottom: '56.25%', /* 16:9 Aspect Ratio */
                            position: 'relative', 
                            height: 0, 
                            marginTop: '20px', 
                            borderRadius: '6px',
                            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)'
                        }}
                    >
                        <iframe 
                            width="100%" 
                            height="100%" 
                            src={embedUrl} 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                            title={resource.title}
                            style={{ position: 'absolute', top: 0, left: 0 }}
                        ></iframe>
                    </div>
                ) : (
                    // --- DEFAULT TEXT/DOCUMENT LINK ---
                    <>
                        <p style={{ whiteSpace: 'pre-wrap', fontFamily: resource.type === 'Guide' ? 'sans-serif' : 'monospace', background: resource.type !== 'Guide' ? '#e9f9f2' : 'transparent', padding: '10px', borderRadius: '4px' }}>
                            {mainContent}
                        </p>
                        
                        {(isDocument || isVideo) && resource.contentLink && (
                            <a href={resource.contentLink} target="_blank" rel="noopener noreferrer" style={{ color: '#0077B6', fontWeight: 'bold' }}>
                                {isVideo ? 'Watch on YouTube (External)' : 'View Document'}
                            </a>
                        )}
                    </>
                )}
            </div>
        );
    };
    
    return (
        <div style={{ padding: '30px', maxWidth: '1000px', margin: '0 auto' }}>
            
            <Link to="/learn" style={{ float: 'right', color: '#0077B6', textDecoration: 'none', fontWeight: 'bold' }}>&larr; Back to Library</Link>
            <h1 style={{ color: '#1E272E', marginBottom: '5px' }}>{resource.title}</h1>
            <p style={{ fontSize: '0.9em', color: '#666', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
                **Summary:** {resource.description} | Type: {resource.type}
            </p>
            
            {/* CRITICAL: Conditional Rendering Check */}
            {isQuiz ? renderQuiz() : renderDefaultContent()}
            
            <button 
                style={{ marginTop: '30px', padding: '12px 25px', backgroundColor: '#00B894', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                Start Improvement Plan based on this Resource
            </button>
            
            <p style={{ marginTop: '20px', fontSize: '0.8em', color: '#888' }}>
                Applies to: {resource.businessType} | Issue: {resource.issue}
            </p>
        </div>
    );
};

export default ResourceDetailPage;