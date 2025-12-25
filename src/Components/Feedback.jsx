function Feedback({ overallScore }) {
    let feedbackText = "";

    if (overallScore >= 8) {
        feedbackText = "Excellent performance with strong control."
    }  else if (overallScore >= 6) {
        feedbackText = "Good performance with minor inaccuracies"
    }  else {
        feedbackText ="Needs improvement."
    }

    return (
        <div className="card">
            <h3>Descriptive Feedback</h3>
            <p>{feedbackText}</p>
        </div>
    )
}

export default Feedback