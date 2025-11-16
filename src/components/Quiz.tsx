import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, RotateCcw, Trophy, BookOpen } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

interface QuizResult {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

export default function Quiz() {
  const [questions] = useState<Question[]>([
    {
      id: 1,
      question: "What is the most common method used by cybercriminals to gain access to your computer?",
      options: [
        "Guessing your password",
        "Sending you a phishing email",
        "Hacking into your router",
        "Stealing your computer"
      ],
      correctAnswer: 1,
      explanation: "Phishing emails are the most common method because they rely on human error rather than technical vulnerabilities. They trick users into revealing sensitive information or downloading malware.",
      category: "Phishing"
    },
    {
      id: 2,
      question: "Which of the following is the strongest password?",
      options: [
        "password123",
        "JohnDoe1985",
        "J#9$mKp2@vLx",
        "iloveyou"
      ],
      correctAnswer: 2,
      explanation: "Strong passwords should be at least 12 characters long and include a mix of uppercase and lowercase letters, numbers, and special characters. Avoid using personal information or common words.",
      category: "Passwords"
    },
    {
      id: 3,
      question: "What should you do if you receive an email from your bank asking for your account details?",
      options: [
        "Reply with your account details immediately",
        "Click on the link in the email to verify your account",
        "Delete the email and contact your bank directly using official contact information",
        "Forward the email to your friends to warn them"
      ],
      correctAnswer: 2,
      explanation: "Legitimate banks will never ask for sensitive information via email. Always contact your bank directly using official channels to verify any suspicious communications.",
      category: "Phishing"
    },
    {
      id: 4,
      question: "Which of the following is NOT a sign of a secure website?",
      options: [
        "The URL begins with 'https://'",
        "There is a padlock icon in the address bar",
        "The website asks for your credit card information on the homepage",
        "The website has a valid security certificate"
      ],
      correctAnswer: 2,
      explanation: "Reputable websites will only ask for sensitive information on secure pages, typically during checkout or account login. Be cautious of websites that request personal information unnecessarily.",
      category: "Web Security"
    },
    {
      id: 5,
      question: "What is two-factor authentication (2FA)?",
      options: [
        "Using two different passwords for the same account",
        "A security process that requires two different types of identification to access an account",
        "Changing your password every two days",
        "Having two email addresses for security purposes"
      ],
      correctAnswer: 1,
      explanation: "2FA adds an extra layer of security by requiring two different types of identification, such as a password and a code sent to your phone, before granting access to an account.",
      category: "Authentication"
    }
  ]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes in seconds

  const currentQuestion = questions[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    if (showResults || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showResults, timeRemaining]);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newResult: QuizResult = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect: selectedAnswer === currentQuestion.correctAnswer
    };

    const updatedResults = [...quizResults, newResult];
    setQuizResults(updatedResults);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      handleSubmitQuiz();
    }
  };

  const handleSubmitQuiz = () => {
    if (selectedAnswer !== null && !showResults) {
      const newResult: QuizResult = {
        questionId: currentQuestion.id,
        selectedAnswer,
        isCorrect: selectedAnswer === currentQuestion.correctAnswer
      };

      setQuizResults(prev => [...prev, newResult]);
    }
    setShowResults(true);
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setQuizResults([]);
    setShowResults(false);
    setTimeRemaining(300);
  };

  const calculateScore = () => {
    const correctAnswers = quizResults.filter(result => result.isCorrect).length;
    return Math.round((correctAnswers / questions.length) * 100);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const score = showResults ? calculateScore() : 0;
  const correctAnswers = quizResults.filter(result => result.isCorrect).length;

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2">Quiz Results</h1>
          <p className="text-slate-600">See how you did and review your answers</p>
        </div>

        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-100 mb-6">
                {score >= 80 ? (
                  <Trophy className="h-12 w-12 text-yellow-500" />
                ) : score >= 60 ? (
                  <CheckCircle className="h-12 w-12 text-green-500" />
                ) : (
                  <BookOpen className="h-12 w-12 text-blue-500" />
                )}
              </div>
              <h2 className="text-3xl font-bold mb-2">
                {score >= 80 ? 'Excellent!' : score >= 60 ? 'Good Job!' : 'Keep Learning!'}
              </h2>
              <p className="text-slate-600 mb-6">
                You scored {correctAnswers} out of {questions.length} ({score}%)
              </p>
              <Progress value={score} className="mb-6" />
              <div className="flex justify-center gap-4">
                <Button onClick={handleRestartQuiz} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Retake Quiz
                </Button>
                <Button variant="outline" onClick={() => window.history.back()}>
                  Back to Learning
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Review Your Answers</h2>
          {questions.map((question, index) => {
            const result = quizResults.find(r => r.questionId === question.id);
            const isCorrect = result?.isCorrect;
            const selectedAnswerIndex = result?.selectedAnswer;

            return (
              <Card key={question.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg mb-2">
                        {index + 1}. {question.question}
                      </CardTitle>
                      <Badge variant="secondary">{question.category}</Badge>
                    </div>
                    {isCorrect ? (
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    ) : (
                      <XCircle className="h-6 w-6 text-red-500" />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    {question.options.map((option, optionIndex) => {
                      let optionClass = "p-3 rounded-lg border";
                      
                      if (optionIndex === question.correctAnswer) {
                        optionClass += " bg-green-50 border-green-500";
                      } else if (optionIndex === selectedAnswerIndex && !isCorrect) {
                        optionClass += " bg-red-50 border-red-500";
                      } else {
                        optionClass += " border-slate-200";
                      }

                      return (
                        <div 
                          key={optionIndex} 
                          className={optionClass}
                        >
                          <div className="flex items-center">
                            <span className="font-medium mr-2">
                              {String.fromCharCode(65 + optionIndex)}.
                            </span>
                            <span>{option}</span>
                            {optionIndex === question.correctAnswer && (
                              <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                            )}
                            {optionIndex === selectedAnswerIndex && !isCorrect && (
                              <XCircle className="h-5 w-5 text-red-500 ml-auto" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-medium mb-1">Explanation:</p>
                    <p className="text-slate-700">{question.explanation}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="mb-2">Cybersecurity Quiz</h1>
          <Badge variant="outline" className="text-lg py-1 px-3">
            {formatTime(timeRemaining)}
          </Badge>
        </div>
        <p className="text-slate-600">Test your knowledge of cybersecurity best practices</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Question {currentQuestionIndex + 1} of {questions.length}</CardTitle>
              <CardDescription>{currentQuestion.category}</CardDescription>
            </div>
            <Progress 
              value={((currentQuestionIndex + 1) / questions.length) * 100} 
              className="w-32" 
            />
          </div>
        </CardHeader>
        <CardContent>
          <h3 className="text-xl font-medium mb-6">{currentQuestion.question}</h3>
          
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedAnswer === index
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
                onClick={() => handleAnswerSelect(index)}
              >
                <div className="flex items-center">
                  <span className="font-medium mr-3">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </Button>
            <Button
              onClick={handleNextQuestion}
              disabled={selectedAnswer === null}
            >
              {currentQuestionIndex === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h3 className="font-medium mb-3">Quiz Tips</h3>
          <ul className="text-sm text-slate-600 space-y-1">
            <li>• You have 5 minutes to complete the quiz</li>
            <li>• Read each question carefully before answering</li>
            <li>• There is no penalty for incorrect answers</li>
            <li>• Review your answers at the end to learn from explanations</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}