// @ts-nocheck
import { Subject } from '../../types';

export const aem: Subject = {
  id: "aem",
  name: "Advanced Engineering Mathematics",
  description: "Advanced mathematical concepts for AI and CS, focusing on probability, optimization, and statistical methods.",
  semester: 3,
  units: [
    {
      id: "unit-1",
      title: "Probability and Distributions",
      description: "Random variables, expectations, and standard distributions.",
      chapters: [
        {
          id: "chap-1",
          title: "Random Variables & Expectations",
          description: "Discrete and continuous random variables and mathematical expectation.",
          topics: [
            {
              id: "random-variables",
              title: "Random Variables",
              knowledge: {
                officialSyllabus: "Discrete and Continuous random variables, probability mass function, probability density function, cumulative distribution function.",
                deepExplanation: "A random variable is a measurable function from a probability space into the real numbers. It quantifies the outcome of random phenomena.",
                simpleExplanation: "A random variable maps outcomes of a random event to numbers. If you flip a coin, heads = 1, tails = 0.",
                advancedExplanation: "Formally, a random variable X on a probability space (Ω, F, P) is an F-measurable function X: Ω → ℝ. Its distribution is the pushforward measure P_X.",
                realWorldExamples: ["Number of defective items on an assembly line (Discrete)", "Time between customer arrivals at a server (Continuous)"],
                visualExplanationHints: ["Draw a mapping from a sample space cloud to a number line.", "Show histograms for discrete and curves for continuous."],
                memoryTricks: ["RV = Real Value for a Random event.", "PDF for Continuous (C comes before P? No, Density is continuous, Mass is discrete)"],
                conceptMaps: {
                  "Random Variable": ["Discrete RV", "Continuous RV", "Distribution Function"]
                },
                dependencyGraph: [],
                learningObjectives: ["Define a random variable.", "Distinguish between discrete and continuous.", "Calculate probabilities using PMF/PDF."],
                difficultyLevel: 2,
                estimatedStudyTime: 60,
                revisionStrategy: "Practice finding the value of 'k' in a given PDF.",
                examStrategy: "Always check if the integral of PDF over all space equals 1.",
                pyqMapping: ["2023_Q1", "2022_Q2"],
                weightage: 5,
                frequentlyAskedQuestions: [{ q: "What is the difference between PMF and PDF?", a: "PMF gives probability at an exact point for discrete RVs. PDF gives density, and probability is area under the curve." }],
                commonMistakes: ["Using PDF values directly as probabilities for continuous RVs."],
                typicalMisconceptions: ["A continuous random variable can have a non-zero probability at a specific exact point (it's always 0)."]
              },
              intelligence: {
                difficultyPrediction: 30,
                failureProbability: 15,
                averageStudyTime: 60,
                expectedMarks: 4,
                weightagePrediction: 5,
                topicDependency: 0,
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 7,
                retentionScore: 80,
                placementScore: 70,
                interviewScore: 80,
                learningPriority: 10,
                careerMapping: ["Data Scientist", "Machine Learning Engineer"]
              }
            },
            {
              id: "expectations",
              title: "Mathematical Expectations",
              knowledge: {
                officialSyllabus: "Expected values, moments, variance, properties of expectation.",
                deepExplanation: "Mathematical expectation is the probability-weighted average of all possible values of a random variable.",
                simpleExplanation: "Expectation is the long-run average. If you play a game forever, it's what you win on average per game.",
                advancedExplanation: "E[X] = ∫ x dF(x). It represents the first moment about the origin. Variance is the second central moment.",
                realWorldExamples: ["Expected return of a stock portfolio.", "Average lifespan of an electronic component."],
                visualExplanationHints: ["Center of mass of a physical object corresponds to expectation."],
                memoryTricks: ["E(aX + b) = aE(X) + b", "Var(aX + b) = a^2 Var(X)"],
                conceptMaps: {
                  "Expectation": ["Mean", "Variance", "Moments"]
                },
                dependencyGraph: ["random-variables"],
                learningObjectives: ["Calculate Mean, Variance.", "Apply properties of expectations.", "Compute higher order moments."],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Memorize the linearity of expectation.",
                examStrategy: "Always write the formula before substituting values to get partial marks.",
                pyqMapping: ["2023_Q2", "2021_Q1"],
                weightage: 6,
                frequentlyAskedQuestions: [{ q: "Is E(XY) always E(X)E(Y)?", a: "Only if X and Y are independent." }],
                commonMistakes: ["Assuming Var(X+Y) = Var(X) + Var(Y) without checking for independence."],
                typicalMisconceptions: ["Expectation is always a value that the random variable can actually take (e.g., average family has 2.4 kids)."]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 20,
                averageStudyTime: 90,
                expectedMarks: 6,
                weightagePrediction: 6,
                topicDependency: 1,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 5,
                retentionScore: 75,
                placementScore: 85,
                interviewScore: 85,
                learningPriority: 9,
                careerMapping: ["Quantitative Analyst", "AI Researcher"]
              }
            }
          ]
        },
        {
          id: "chap-2",
          title: "Probability Distributions",
          description: "Standard discrete and continuous distributions.",
          topics: [
            {
              id: "standard-distributions",
              title: "Binomial, Poisson, Normal, Uniform, Exponential",
              knowledge: {
                officialSyllabus: "Binomial, Poisson, Normal, Uniform, and Exponential distributions and their properties.",
                deepExplanation: "Probability distributions model the behavior of different types of random phenomena. Normal applies to sums of independent RVs, Poisson models rare events over time/space, Binomial models discrete successes in n trials.",
                simpleExplanation: "Binomial = coin flips. Poisson = buses arriving. Normal = heights of people. Uniform = rolling a fair die. Exponential = waiting time for a bus.",
                advancedExplanation: "The Normal distribution is the limit of the Binomial distribution (De Moivre-Laplace). Poisson is the limit of Binomial as n→∞, p→0, np=λ.",
                realWorldExamples: ["Quality control (Binomial)", "Call center arrivals (Poisson)", "Sensor noise (Normal)", "Decay of radioactive particles (Exponential)"],
                visualExplanationHints: ["Bell curve for normal.", "Right-skewed curve for exponential."],
                memoryTricks: ["Binomial: Bi (Two outcomes)", "Poisson: 'Poison' is rare (rare events)", "Normal: The standard bell curve"],
                conceptMaps: {
                  "Distributions": ["Discrete (Binomial, Poisson)", "Continuous (Normal, Exponential, Uniform)"]
                },
                dependencyGraph: ["random-variables", "expectations"],
                learningObjectives: ["Identify the appropriate distribution for a given problem.", "Calculate probabilities using standard formulas.", "Use the standard normal table (Z-table)."],
                difficultyLevel: 4,
                estimatedStudyTime: 180,
                revisionStrategy: "Create a cheat sheet with PMF/PDF, Mean, and Variance for each distribution.",
                examStrategy: "For Normal distribution questions, always draw the bell curve and shade the required area before calculating Z-scores.",
                pyqMapping: ["2023_Q3", "2022_Q3", "2021_Q2"],
                weightage: 12,
                frequentlyAskedQuestions: [{ q: "When to approximate Binomial with Poisson?", a: "When n is large (n > 50) and p is small (p < 0.05)." }],
                commonMistakes: ["Forgetting the continuity correction when approximating Binomial with Normal."],
                typicalMisconceptions: ["All symmetric distributions are Normal."]
              },
              intelligence: {
                difficultyPrediction: 65,
                failureProbability: 35,
                averageStudyTime: 180,
                expectedMarks: 12,
                weightagePrediction: 15,
                topicDependency: 2,
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 65,
                revisionInterval: 4,
                retentionScore: 60,
                placementScore: 90,
                interviewScore: 95,
                learningPriority: 10,
                careerMapping: ["Data Scientist", "Actuary", "Machine Learning Engineer"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      title: "Statistical Methods",
      description: "Correlation, Regression, and Curve Fitting.",
      chapters: [
        {
          id: "chap-3",
          title: "Correlation and Regression",
          description: "Understanding relationships between variables.",
          topics: [
            {
              id: "correlation",
              title: "Correlation",
              knowledge: {
                officialSyllabus: "Karl Pearson’s coefficient of correlation, Rank correlation.",
                deepExplanation: "Correlation quantifies the degree to which two variables move in coordination with one another. Pearson measures linear dependence.",
                simpleExplanation: "Correlation tells you if two things go up together, go opposite ways, or don't care about each other.",
                advancedExplanation: "Covariance normalized by the product of standard deviations: ρ(X,Y) = Cov(X,Y) / (σX σY). It is bounded by Cauchy-Schwarz inequality to [-1, 1].",
                realWorldExamples: ["Height and Weight (Positive)", "Study time and Exam errors (Negative)", "Shoe size and IQ (Zero)"],
                visualExplanationHints: ["Scatter plots with positive, negative, and zero trend lines."],
                memoryTricks: ["-1 to 1: Perfect Negative to Perfect Positive."],
                conceptMaps: {
                  "Correlation": ["Pearson (Linear)", "Spearman (Rank/Monotonic)"]
                },
                dependencyGraph: ["expectations"],
                learningObjectives: ["Calculate Pearson's r.", "Calculate Spearman's rank correlation.", "Interpret the correlation coefficient."],
                difficultyLevel: 2,
                estimatedStudyTime: 90,
                revisionStrategy: "Remember the formula using covariance.",
                examStrategy: "Use tabular form to calculate sums of x, y, x^2, y^2, and xy to avoid calculation errors.",
                pyqMapping: ["2023_Q4", "2020_Q3"],
                weightage: 8,
                frequentlyAskedQuestions: [{ q: "Does correlation imply causation?", a: "No, two variables can be highly correlated due to a confounding third variable." }],
                commonMistakes: ["Failing to rank data before applying Spearman's formula."],
                typicalMisconceptions: ["Zero correlation means no relationship (it only means no LINEAR relationship)."]
              },
              intelligence: {
                difficultyPrediction: 25,
                failureProbability: 10,
                averageStudyTime: 90,
                expectedMarks: 8,
                weightagePrediction: 8,
                topicDependency: 1,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 10,
                retentionScore: 85,
                placementScore: 70,
                interviewScore: 75,
                learningPriority: 8,
                careerMapping: ["Data Analyst", "Statistician"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-3",
      title: "Optimization Techniques I",
      description: "Linear Programming, Simplex Method, and Duality.",
      chapters: [
        {
          id: "chap-4",
          title: "Linear Programming",
          description: "Solving linear optimization problems.",
          topics: [
            {
              id: "simplex-method",
              title: "Simplex Method",
              knowledge: {
                officialSyllabus: "Linear Programming Formulation, Simplex method, Big-M method.",
                deepExplanation: "The Simplex method is an iterative procedure for solving linear programs. It moves from one extreme point (vertex) of the feasible region to an adjacent one, improving the objective function at each step.",
                simpleExplanation: "Imagine you are on a multi-dimensional jewel with flat edges. You want to reach the highest point. Simplex walks along the edges going upwards until it can't go higher.",
                advancedExplanation: "Algebraically, Simplex performs pivot operations on the Tableau, exchanging basic and non-basic variables to maintain primal feasibility while working towards dual feasibility.",
                realWorldExamples: ["Resource allocation in manufacturing.", "Diet problem (minimizing cost while meeting nutrition)."],
                visualExplanationHints: ["Polygonal feasible region with vertices marked.", "Arrows showing movement from origin to optimal vertex."],
                memoryTricks: ["Entering variable: Most negative in Z-row (for Max). Leaving variable: Smallest non-negative ratio."],
                conceptMaps: {
                  "Simplex": ["Standard Form", "Initial Tableau", "Pivot Element", "Optimality Condition"]
                },
                dependencyGraph: [],
                learningObjectives: ["Convert LPP to standard form with slack/surplus variables.", "Perform Simplex iterations.", "Identify alternate, unbounded, or infeasible solutions from the tableau."],
                difficultyLevel: 4,
                estimatedStudyTime: 180,
                revisionStrategy: "Practice at least two full 3-variable Big-M problems by hand.",
                examStrategy: "Check your pivot math at every step. One arithmetic error cascades and ruins the entire problem.",
                pyqMapping: ["2023_Q5", "2022_Q5", "2021_Q4"],
                weightage: 12,
                frequentlyAskedQuestions: [{ q: "When do we use Big-M?", a: "When standard LPP requires artificial variables (i.e., >= or = constraints)." }],
                commonMistakes: ["Selecting a negative ratio for the leaving variable.", "Forgetting to change signs when converting Min to Max."],
                typicalMisconceptions: ["Artificial variables have a physical meaning (they don't, they are mathematical hacks)."]
              },
              intelligence: {
                difficultyPrediction: 75,
                failureProbability: 40,
                averageStudyTime: 180,
                expectedMarks: 12,
                weightagePrediction: 15,
                topicDependency: 0,
                conceptConfidence: 60,
                weakTopicDetection: false,
                masteryScore: 70,
                revisionInterval: 3,
                retentionScore: 65,
                placementScore: 85,
                interviewScore: 80,
                learningPriority: 10,
                careerMapping: ["Operations Researcher", "Supply Chain Analyst"]
              }
            },
            {
              id: "duality",
              title: "Duality in LPP",
              knowledge: {
                officialSyllabus: "Concept of Duality, Dual LPP formulation, Weak and Strong Duality Theorems.",
                deepExplanation: "Every linear programming problem (Primal) has an associated problem (Dual). The dual variables act as shadow prices for the primal constraints.",
                simpleExplanation: "Duality is like looking at the same problem from the other side. If primal is maximizing profit given resources, dual is minimizing the value of resources.",
                advancedExplanation: "By strong duality theorem, if primal has an optimal solution, dual also has an optimal solution, and their objective values are equal. This is foundational for interior point methods.",
                realWorldExamples: ["Pricing resources.", "Economic interpretation of shadow prices in business."],
                visualExplanationHints: ["Table mapping Primal Constraints to Dual Variables, and Primal Variables to Dual Constraints."],
                memoryTricks: ["Max -> Min. <= constraint -> >= constraint. RHS -> Objective coefficients."],
                conceptMaps: {
                  "Duality": ["Primal-Dual relations", "Shadow Prices", "Strong Duality"]
                },
                dependencyGraph: ["simplex-method"],
                learningObjectives: ["Write the dual of any LPP.", "Use dual solution to find primal solution.", "Understand shadow prices."],
                difficultyLevel: 3,
                estimatedStudyTime: 120,
                revisionStrategy: "Memorize the primal-dual conversion table.",
                examStrategy: "When a primal has many constraints but few variables, solving the dual via Simplex is computationally much faster.",
                pyqMapping: ["2023_Q6", "2022_Q6"],
                weightage: 8,
                frequentlyAskedQuestions: [{ q: "What is a shadow price?", a: "The rate of improvement in the objective function per unit increase in the RHS of a constraint." }],
                commonMistakes: ["Messing up the signs of dual variables when primal has mixed constraints (=, <=, >=)."],
                typicalMisconceptions: ["The dual is just a mathematical trick with no real-world meaning."]
              },
              intelligence: {
                difficultyPrediction: 55,
                failureProbability: 25,
                averageStudyTime: 120,
                expectedMarks: 8,
                weightagePrediction: 8,
                topicDependency: 1,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 7,
                retentionScore: 70,
                placementScore: 70,
                interviewScore: 60,
                learningPriority: 8,
                careerMapping: ["Economist", "Operations Researcher"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-4",
      title: "Optimization Techniques II",
      description: "Non-linear programming, Lagrangian, and KKT conditions.",
      chapters: [
        {
          id: "chap-5",
          title: "Non-Linear Programming",
          description: "Optimizing non-linear functions subject to constraints.",
          topics: [
            {
              id: "lagrangian-multipliers",
              title: "Lagrangian Multipliers",
              knowledge: {
                officialSyllabus: "Non-linear programming, method of Lagrange multipliers.",
                deepExplanation: "The method of Lagrange multipliers is a strategy for finding the local maxima and minima of a function subject to equality constraints. It introduces a new scalar variable (multiplier) for each constraint.",
                simpleExplanation: "If you want to climb the highest mountain but you are forced to walk only on a specific path, Lagrangian multipliers help you find the highest point on that path.",
                advancedExplanation: "The gradient of the objective function must be parallel to the gradient of the constraint surface at the optimal point: ∇f = λ∇g. The Lagrangian is L(x,λ) = f(x) - λ(g(x) - c).",
                realWorldExamples: ["Maximum entropy distributions.", "Minimizing material cost for a fixed volume container.", "Support Vector Machines (SVMs)."],
                visualExplanationHints: ["Contour lines of f(x,y) tangent to the constraint curve g(x,y)=c."],
                memoryTricks: ["∇f = λ∇g", "Set partial derivatives of L to 0."],
                conceptMaps: {
                  "Lagrangian": ["Objective Function", "Equality Constraints", "Lagrangian Function", "Stationary Points"]
                },
                dependencyGraph: [],
                learningObjectives: ["Formulate the Lagrangian function.", "Solve equations derived from ∇L = 0.", "Interpret the Lagrange multiplier."],
                difficultyLevel: 4,
                estimatedStudyTime: 150,
                revisionStrategy: "Practice finding derivatives and solving the resulting non-linear systems of equations.",
                examStrategy: "Writing down the Lagrangian function L(x,λ) correctly will guarantee you partial marks.",
                pyqMapping: ["2023_Q7", "2021_Q7"],
                weightage: 10,
                frequentlyAskedQuestions: [{ q: "What does λ represent physically?", a: "The rate of change of the optimal value with respect to the constraint bound." }],
                commonMistakes: ["Failing to solve the algebraic system of equations correctly.", "Forgetting the constraint equation itself when solving ∇L=0."],
                typicalMisconceptions: ["Lagrange multipliers handle inequalities natively (they don't, KKT is needed for inequalities)."]
              },
              intelligence: {
                difficultyPrediction: 60,
                failureProbability: 30,
                averageStudyTime: 150,
                expectedMarks: 10,
                weightagePrediction: 10,
                topicDependency: 0,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 6,
                retentionScore: 70,
                placementScore: 80,
                interviewScore: 85,
                learningPriority: 9,
                careerMapping: ["Machine Learning Engineer", "Mathematical Modeler"]
              }
            }
          ]
        }
      ]
    }
  ],
  formulas: [
    {
      id: "f1",
      name: "Expectation",
      formula: "E[X] = \\sum x_i p_i",
      description: "Mathematical expectation for discrete random variables."
    },
    {
      id: "f2",
      name: "Normal PDF",
      formula: "f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}",
      description: "Probability density function for the Normal distribution."
    },
    {
      id: "f3",
      name: "Pearson Correlation Coefficient",
      formula: "r = \\frac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum(x_i - \\bar{x})^2 \\sum(y_i - \\bar{y})^2}}",
      description: "Calculates linear correlation."
    },
    {
      id: "f4",
      name: "Lagrangian",
      formula: "L(x, \\lambda) = f(x) + \\lambda(g(x) - c)",
      description: "Lagrangian function for equality constraints."
    }
  ],
  codeSnippets: [
    {
      id: "cs1",
      title: "Simplex in Python (SciPy)",
      code: "from scipy.optimize import linprog\n\nc = [-1, -2] # Maximize x_1 + 2x_2 is minimize -x_1 - 2x_2\nA = [[2, 1], [1, 1]]\nb = [20, 16]\nx0_bounds = (0, None)\nx1_bounds = (0, None)\n\nres = linprog(c, A_ub=A, b_ub=b, bounds=[x0_bounds, x1_bounds], method='simplex')\nprint(res)",
      language: "python",
      description: "Solving a simple Linear Programming problem using SciPy."
    }
  ],
  pyqs: [
    {
      id: "2023_Q5",
      year: 2023,
      question: "Solve the following LPP using Simplex Method: Maximize Z = 3x1 + 2x2 subject to x1 + x2 <= 4, x1 - x2 <= 2, x1, x2 >= 0.",
      solution: "Convert to standard form by adding slack variables s1, s2. Form initial tableau. Pivot. Optimal solution: x1 = 3, x2 = 1, Max Z = 11.",
      marks: 8
    }
  ],
  quizBank: [
    {
      id: "q1",
      question: "What is the expected value of a fair 6-sided die roll?",
      options: ["3", "3.5", "4", "4.5"],
      correctAnswer: "3.5",
      explanation: "E[X] = (1+2+3+4+5+6)/6 = 3.5"
    }
  ],
  flashcards: [
    {
      id: "fc1",
      front: "What is the variance of a Poisson distribution with parameter λ?",
      back: "λ (Both mean and variance are λ)."
    }
  ],
  labs: [],
  viva: [
    {
      id: "v1",
      question: "Why do we introduce slack variables in the Simplex method?",
      answer: "To convert inequality constraints (<=) into equality constraints, which allows us to solve the system of linear equations algebraically in the tableau."
    }
  ],
  roadmap: [
    {
      id: "rd1",
      title: "Step 1: Probability Foundation",
      description: "Master RVs, PDFs, and standard distributions."
    },
    {
      id: "rd2",
      title: "Step 2: Linear Optimization",
      description: "Learn formulation, Simplex, and Duality."
    },
    {
      id: "rd3",
      title: "Step 3: Non-Linear Optimization",
      description: "Master Lagrangian multipliers for advanced ML algorithms."
    }
  ]
};
