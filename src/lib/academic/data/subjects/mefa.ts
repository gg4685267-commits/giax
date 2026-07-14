// @ts-nocheck
import { Subject } from '../../types';

export const MEFA: Subject = {
  id: "mefa",
  title: "Managerial Economics and Financial Accounting",
  description: "In-depth exploration of managerial economics, market structures, financial statement analysis, ratio analysis, and capital budgeting for engineering students.",
  units: [
    {
      id: "unit-1-market-structures",
      title: "Market Structures and Pricing Strategies",
      description: "Analysis of various market structures including Perfect Competition, Monopoly, Monopolistic Competition, and Oligopoly.",
      chapters: [
        {
          id: "chapter-1-market-dynamics",
          title: "Dynamics of Market Structures",
          description: "Understanding how price and output are determined under different market conditions.",
          topics: [
            {
              id: "perfect-competition-and-monopoly",
              title: "Perfect Competition and Monopoly",
              description: "The two extremes of market structures: ideal competitive markets vs. single-seller dominance.",
              knowledge: {
                officialSyllabus: "Characteristics of Perfect Competition and Monopoly, Price-Output determination in short and long run.",
                deepExplanation: "Perfect Competition is a theoretical market structure characterized by a large number of buyers and sellers, homogeneous products, perfect information, and free entry/exit. Firms are price takers, meaning marginal revenue equals average revenue and price (MR = AR = P). In the short run, firms can earn supernormal profits, but in the long run, free entry drives profits to zero economic profit where P = minimum Average Total Cost (ATC). Monopoly, conversely, exists when a single firm constitutes the entire industry, producing a product with no close substitutes. High barriers to entry exist. The monopolist is a price maker, facing a downward-sloping demand curve. Profit maximization occurs where MR = MC, but price is determined from the demand curve above this intersection, leading to P > MC and persistent long-run economic profits, causing allocative inefficiency.",
                simpleExplanation: "Imagine a farmer's market where everyone sells identical tomatoes at the exact same price; that's perfect competition. Now imagine you hold the only patent for a life-saving drug; you control the supply and the price, making you a monopoly.",
                advancedExplanation: "In Perfect Competition, the firm's supply curve is its Marginal Cost (MC) curve above the Average Variable Cost (AVC). Allocative efficiency (P=MC) and productive efficiency (P=min ATC) are achieved in long-run equilibrium. In Monopoly, the divergence between Price and Marginal Revenue (P > MR) results in a Deadweight Loss (DWL) because the monopolist restricts output to Q_monopoly < Q_competitive to maximize profit. The Lerner Index (L = (P - MC)/P) quantifies monopoly power, being zero for perfect competition and approaching 1 as market power increases.",
                realWorldExamples: [
                  "Agricultural commodities markets closely resemble perfect competition.",
                  "Local utilities (water, electricity grids) are classic examples of natural monopolies.",
                  "Pharmaceutical companies holding exclusive patents operate as temporary monopolies."
                ],
                visualExplanationHints: [
                  "Side-by-side graphs: Firm vs Industry in Perfect Competition showing horizontal demand for the firm.",
                  "Monopoly graph: Downward sloping Demand and MR curves, U-shaped ATC and MC, highlighting the profit box and Deadweight loss triangle."
                ],
                memoryTricks: [
                  "Perfect Competition: Many Identical (Homogeneous) Price-takers Free (Free entry/exit) - MIPF.",
                  "Monopoly rules: MR = MC for quantity, shoot UP to Demand for price."
                ],
                conceptMaps: ["Market Structures -> [Extremes] -> Perfect Competition (Price Takers, Efficiency) vs Monopoly (Price Makers, Deadweight Loss)."],
                dependencyGraph: ["Basic Demand and Supply", "Cost Concepts (MC, ATC, AVC)"],
                learningObjectives: [
                  "Differentiate between perfect competition and monopoly characteristics.",
                  "Determine profit-maximizing price and output graphically.",
                  "Analyze the economic efficiency of both market structures."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 60,
                revisionStrategy: "Draw the short-run and long-run equilibrium graphs from memory. Focus on the P=MC vs P>MC distinction.",
                examStrategy: "Always define the market structure first. If asked about equilibrium, state the MR=MC rule and then explain what happens to profits in the long run.",
                pyqMapping: ["Define Perfect Competition and explain price determination.", "Compare short-run and long-run equilibrium of a monopolist."],
                weightage: 15,
                frequentlyAskedQuestions: [
                  {
                    q: "Why does a perfectly competitive firm have a horizontal demand curve?",
                    a: "Because it is a price taker; it can sell any quantity at the market-determined price but cannot charge even a fraction more without losing all sales."
                  },
                  {
                    q: "Can a monopolist incur losses?",
                    a: "Yes, in the short run, if the demand (price) is below average total cost at the profit-maximizing output level, though they will shut down if price falls below average variable cost."
                  }
                ],
                commonMistakes: [
                  "Confusing the industry demand curve (downward sloping) with the firm demand curve (horizontal) in perfect competition.",
                  "Setting Price equal to Marginal Revenue (P=MR) in a monopoly."
                ],
                typicalMisconceptions: [
                  "Thinking monopolies can charge ANY price they want (they are constrained by the market demand curve)."
                ]
              },
              intelligence: {
                difficultyPrediction: 65,
                failureProbability: 25,
                averageStudyTime: 60,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: "High",
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 7,
                retentionScore: 75,
                placementScore: 40,
                interviewScore: 50,
                learningPriority: 9,
                careerMapping: ["Pricing Analyst", "Economic Consultant", "Product Manager"]
              }
            },
            {
              id: "monopolistic-competition-and-oligopoly",
              title: "Monopolistic Competition and Oligopoly",
              description: "The realistic intermediate market structures involving differentiated products and interdependent firms.",
              knowledge: {
                officialSyllabus: "Features of Monopolistic Competition, Product differentiation. Features of Oligopoly, Kinked demand curve, Cartels and Collusion.",
                deepExplanation: "Monopolistic Competition features many sellers offering differentiated products (similar but not identical). There is free entry and exit. Because of differentiation, each firm faces a highly elastic, downward-sloping demand curve. In the short run, firms can make profit/loss, but long-run free entry drives profits to normal (P=ATC), though not at minimum ATC (excess capacity theorem). Oligopoly is an industry dominated by a few large firms. The defining characteristic is mutual interdependence—one firm's pricing/output decisions directly affect competitors. This leads to rigid prices, often explained by the Kinked Demand Curve model (competitors match price cuts but ignore price increases). Oligopolists may also collude (form cartels like OPEC) to act as a joint monopoly, though game theory (Prisoner's Dilemma) shows these agreements are inherently unstable due to incentives to cheat.",
                simpleExplanation: "Monopolistic Competition is like the fast-food industry: many places sell burgers, but a Big Mac is different from a Whopper. Oligopoly is like the telecom industry (Jio, Airtel, Vi) where a price cut by one forces the others to react immediately.",
                advancedExplanation: "The Kinked Demand Curve model creates a discontinuous Marginal Revenue curve, meaning MC can fluctuate within a certain range without altering the profit-maximizing price and quantity, explaining price stickiness. In game theory terms, Nash Equilibrium in an oligopoly often results in lower profits than collusive outcomes, but unilateral deviation is the dominant strategy.",
                realWorldExamples: [
                  "Monopolistic Competition: Restaurants, FMCG brands (soaps, toothpaste), clothing brands.",
                  "Oligopoly: Telecom operators, Aircraft manufacturers (Boeing vs Airbus), Automotive industry."
                ],
                visualExplanationHints: [
                  "Monopolistic long-run graph showing ATC tangent to the Demand curve at a quantity left of min ATC (excess capacity).",
                  "Kinked demand curve for Oligopoly with a vertical gap in the MR curve."
                ],
                memoryTricks: [
                  "Monopolistic Competition = Monopoly (Downward demand) + Perfect Comp (Free entry/Zero LR profit).",
                  "Oligopoly = Few sellers, Interdependence, Stickiness."
                ],
                conceptMaps: ["Imperfect Markets -> Differentiation (Monopolistic) vs Interdependence (Oligopoly)."],
                dependencyGraph: ["Perfect Competition and Monopoly", "Price Elasticity"],
                learningObjectives: [
                  "Understand product differentiation and its economic impact.",
                  "Analyze why oligopoly prices tend to be rigid.",
                  "Apply basic game theory to oligopoly firm behavior."
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 75,
                revisionStrategy: "Focus on the 'Excess Capacity' concept for Monopolistic, and the reasoning behind the 'Kink' in Oligopoly.",
                examStrategy: "If asked about Oligopoly, mention 'mutual interdependence' in the very first line. It's the keyword examiners look for.",
                pyqMapping: ["Explain the Kinked Demand Curve hypothesis.", "Why does excess capacity emerge in Monopolistic Competition?"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  {
                    q: "Why do firms in monopolistic competition advertise heavily?",
                    a: "To differentiate their products and make their demand curve more inelastic, increasing their pricing power."
                  },
                  {
                    q: "Why are cartels illegal in most countries?",
                    a: "Because they operate like monopolies by fixing prices and reducing output, which harms consumer surplus and creates deadweight loss."
                  }
                ],
                commonMistakes: [
                  "Confusing Monopolistic Competition with Monopoly.",
                  "Thinking the Kinked Demand Curve explains HOW prices are set originally (it only explains why they stay rigid)."
                ],
                typicalMisconceptions: [
                  "Assuming oligopolies always compete on price. In reality, they prefer non-price competition (advertising, features) to avoid price wars."
                ]
              },
              intelligence: {
                difficultyPrediction: 75,
                failureProbability: 30,
                averageStudyTime: 75,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: "High",
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 5,
                retentionScore: 70,
                placementScore: 60,
                interviewScore: 65,
                learningPriority: 8,
                careerMapping: ["Strategy Consultant", "Business Analyst", "Marketing Strategist"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-2-financial-accounting",
      title: "Financial Accounting & Statement Analysis",
      description: "Basics of accounting principles, construction of financial statements, and rigorous ratio analysis.",
      chapters: [
        {
          id: "chapter-1-financial-statements",
          title: "Understanding Financial Statements",
          description: "Anatomy of Balance Sheets, Income Statements, and Cash Flow Statements.",
          topics: [
            {
              id: "accounting-basics-and-statements",
              title: "Financial Statements Construction",
              description: "The foundational pillars of accounting: Assets, Liabilities, Equity, Revenues, and Expenses.",
              knowledge: {
                officialSyllabus: "Generally Accepted Accounting Principles (GAAP), Double Entry System, Journal, Ledger, Trial Balance, Trading & P&L Account, Balance Sheet.",
                deepExplanation: "Financial accounting is based on the fundamental equation: Assets = Liabilities + Shareholder's Equity. Every transaction uses double-entry bookkeeping, maintaining this balance. The accounting cycle involves recording journal entries, posting to ledgers, and extracting a trial balance. The Income Statement (P&L) records revenues and expenses over a period to determine Net Income (matching principle). The Balance Sheet provides a snapshot of financial position at a specific point in time. The Cash Flow statement reconciles net income to actual cash changes across Operating, Investing, and Financing activities. GAAP ensures consistency, comparability, and reliability through principles like accrual accounting, conservatism, and historical cost.",
                simpleExplanation: "A Balance Sheet tells you what you own (Assets) and what you owe (Liabilities). The Income statement tells you if you made money or lost money this year. The Cash Flow statement tells you exactly where your physical cash went.",
                advancedExplanation: "The interplay between statements is crucial. Net Income from the P&L flows into Retained Earnings on the Balance Sheet. Depreciation acts as a non-cash expense reducing Net Income on the P&L, but is added back in the Cash Flow from Operations. Working Capital changes (like an increase in Accounts Receivable) tie Balance Sheet fluctuations directly to Operating Cash Flows, highlighting the difference between accrual profits and cash liquidity.",
                realWorldExamples: [
                  "When Apple sells an iPhone on credit, Revenue increases (Income Statement), Accounts Receivable increases (Balance Sheet), but Cash Flow from Operations doesn't reflect the cash until the customer actually pays.",
                  "Buying machinery reduces cash (Investing Cash Flow) and increases fixed assets (Balance Sheet), with depreciation expense spread over years (Income Statement)."
                ],
                visualExplanationHints: [
                  "A flow diagram showing how Net Income from the Income Statement links to Retained Earnings in the Balance Sheet.",
                  "A visual scale balancing Assets on one side and Liabilities + Equity on the other."
                ],
                memoryTricks: [
                  "ALE: Assets = Liabilities + Equity.",
                  "DEAD CLIC: Debit Expenses, Assets, Drawings. Credit Liabilities, Income, Capital."
                ],
                conceptMaps: ["Accounting Cycle -> Journal -> Ledger -> Trial Balance -> Final Accounts (Trading, P&L, Balance Sheet)."],
                dependencyGraph: [],
                learningObjectives: [
                  "Apply double-entry bookkeeping rules to transactions.",
                  "Prepare a basic Income Statement and Balance Sheet.",
                  "Understand the accrual concept vs cash concept."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Practice formatting Trading, P&L, and Balance Sheet with a 10-item trial balance. Ensure the Balance Sheet tallies.",
                examStrategy: "If the balance sheet doesn't tally in the exam, do not waste 20 minutes finding a 10-rupee error. Write a note, leave it, and secure marks on the formatting and P&L.",
                pyqMapping: ["Prepare Final Accounts from the given Trial Balance.", "Explain Accounting Conventions (Conservatism, Consistency)."],
                weightage: 20,
                frequentlyAskedQuestions: [
                  {
                    q: "Why is Depreciation added back in the Cash Flow Statement?",
                    a: "Because it was subtracted to calculate Net Income, but no actual cash left the business for depreciation in that specific year."
                  },
                  {
                    q: "What is the difference between Gross Profit and Net Profit?",
                    a: "Gross profit is Revenue minus Cost of Goods Sold (direct costs). Net Profit subtracts all operating and non-operating expenses (indirect costs, taxes, interest)."
                  }
                ],
                commonMistakes: [
                  "Treating Drawings or Dividends as an expense on the P&L (they should reduce Equity).",
                  "Mixing up current assets (inventory, receivables) with fixed assets (machinery)."
                ],
                typicalMisconceptions: [
                  "Thinking 'Profit' equals 'Cash in the bank'. A highly profitable company can go bankrupt if all its money is tied up in unpaid invoices (receivables)."
                ]
              },
              intelligence: {
                difficultyPrediction: 60,
                failureProbability: 20,
                averageStudyTime: 90,
                expectedMarks: 15,
                weightagePrediction: 20,
                topicDependency: "Foundational",
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 10,
                retentionScore: 80,
                placementScore: 70,
                interviewScore: 60,
                learningPriority: 10,
                careerMapping: ["Financial Analyst", "Accountant", "Startup Founder"]
              }
            }
          ]
        },
        {
          id: "chapter-2-ratio-analysis",
          title: "Ratio Analysis for Managerial Decisions",
          description: "Using mathematical relationships between financial statement figures to evaluate performance.",
          topics: [
            {
              id: "financial-ratio-analysis",
              title: "Liquidity, Solvency, Profitability & Activity Ratios",
              description: "The primary toolkit for dissecting a company's financial health and operational efficiency.",
              knowledge: {
                officialSyllabus: "Meaning, Significance, and Limitations of Ratio Analysis. Calculation of Liquidity, Profitability, Solvency, and Activity/Turnover ratios.",
                deepExplanation: "Ratio analysis transforms absolute financial numbers into meaningful relationships for comparison across time or competitors. \n1. Liquidity Ratios (Current, Quick) measure short-term debt-paying ability. A current ratio of 2:1 is traditionally safe.\n2. Solvency Ratios (Debt-to-Equity, Interest Coverage) assess long-term survival and financial leverage risk.\n3. Profitability Ratios (Gross Margin, Net Margin, ROE, ROA) evaluate the firm's ability to generate earnings relative to sales or investment. DuPont Analysis breaks down ROE into margin, turnover, and leverage.\n4. Activity/Turnover Ratios (Inventory Turnover, Receivables Turnover) measure how efficiently a firm uses its assets. Higher turnover usually implies better management, minimizing tied-up capital.",
                simpleExplanation: "Liquidity asks: Can we pay our bills this month? Solvency asks: Will we survive the next 5 years? Profitability asks: Are we making money? Activity asks: Are we using our resources effectively or letting them gather dust?",
                advancedExplanation: "While high ratios generally seem better, context is crucial. A very high Current Ratio might indicate poor cash management (idle cash) or obsolete inventory. High Debt-to-Equity increases financial risk but can amplify Return on Equity (ROE) in good times (financial leverage). The Cash Conversion Cycle (Days Sales Outstanding + Days Inventory Outstanding - Days Payable Outstanding) is the ultimate operational efficiency metric derived from activity ratios.",
                realWorldExamples: [
                  "A supermarket has a low Current Ratio because inventory turns over instantly into cash, whereas an aerospace manufacturer requires a high Current Ratio.",
                  "Tech startups often have high Debt-to-Equity ratios initially, while mature utility companies maintain stable, higher debt loads."
                ],
                visualExplanationHints: [
                  "A dashboard visual showing 4 quadrants: Liquidity (Cash icons), Solvency (Scale with debt/equity), Profitability (Upward graph), Activity (Gears turning)."
                ],
                memoryTricks: [
                  "Quick Ratio = Current Assets WITHOUT Inventory (because inventory isn't 'quick' to sell).",
                  "Turnover ratios almost always have 'Sales' or 'COGS' in the numerator."
                ],
                conceptMaps: ["Ratio Analysis -> [Liquidity (Short-term), Solvency (Long-term), Activity (Efficiency), Profitability (Returns)]."],
                dependencyGraph: ["Accounting Basics and Statements"],
                learningObjectives: [
                  "Calculate the 15 primary financial ratios from given financial statements.",
                  "Interpret the health of a company based on computed ratios.",
                  "Understand the limitations of ratio analysis (window dressing, historical data)."
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 120,
                revisionStrategy: "Make a formula cheat sheet. Practice interpreting what an 'increase' or 'decrease' in a specific ratio means practically.",
                examStrategy: "Always write the formula first, substitute the numbers, calculate the result, and write ONE sentence interpreting the result (e.g., 'A current ratio of 1.5 indicates satisfactory short-term liquidity').",
                pyqMapping: ["Calculate Current Ratio, Quick Ratio, and Gross Profit Ratio from the following data.", "Explain the significance of the Debt-Equity ratio."],
                weightage: 20,
                frequentlyAskedQuestions: [
                  {
                    q: "Why exclude inventory from the Quick (Acid-Test) ratio?",
                    a: "In a crisis, inventory might be hard to sell quickly or might have to be sold at a massive discount, making it less liquid than cash or receivables."
                  },
                  {
                    q: "Can Return on Equity (ROE) be artificially inflated?",
                    a: "Yes, by taking on massive amounts of debt. This decreases the equity base, mathematically increasing ROE, but drastically raises the risk of bankruptcy."
                  }
                ],
                commonMistakes: [
                  "Using Sales instead of Cost of Goods Sold (COGS) for Inventory Turnover (COGS is more accurate as inventory is recorded at cost).",
                  "Failing to average the Opening and Closing balances for turnover ratios when available."
                ],
                typicalMisconceptions: [
                  "Assuming 'Window Dressing' is illegal. It is often legal manipulation (e.g., delaying supplier payments just over year-end to artificially inflate cash reserves momentarily)."
                ]
              },
              intelligence: {
                difficultyPrediction: 80,
                failureProbability: 35,
                averageStudyTime: 120,
                expectedMarks: 15,
                weightagePrediction: 20,
                topicDependency: "High",
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 4,
                retentionScore: 65,
                placementScore: 90,
                interviewScore: 85,
                learningPriority: 10,
                careerMapping: ["Investment Banker", "Equity Research Analyst", "Credit Analyst"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-3-capital-budgeting",
      title: "Capital Budgeting and Investment Decisions",
      description: "Evaluating long-term investment projects using discounted and non-discounted cash flow techniques.",
      chapters: [
        {
          id: "chapter-1-investment-analysis",
          title: "Techniques of Capital Budgeting",
          description: "NPV, IRR, Payback Period, and ARR. The core of corporate finance decision making.",
          topics: [
            {
              id: "capital-budgeting-techniques",
              title: "Discounted and Non-Discounted Cash Flow Methods",
              description: "How companies decide whether a million-dollar project is worth pursuing.",
              knowledge: {
                officialSyllabus: "Nature and significance of capital budgeting. Payback Period, Accounting Rate of Return (ARR), Net Present Value (NPV), Internal Rate of Return (IRR), and Profitability Index (PI).",
                deepExplanation: "Capital budgeting evaluates major investments (new plants, machinery, R&D). Time Value of Money (TVM) is the core principle: a dollar today is worth more than a dollar tomorrow. \n\nNon-discounted methods:\n- Payback Period: Time taken to recover the initial investment. Ignores cash flows after payback and ignores TVM.\n- ARR: Uses accounting profit instead of cash flows. ARR = Average Profit / Average Investment.\n\nDiscounted methods (Modern):\n- NPV (Net Present Value): Sum of Present Values of all cash inflows minus PV of outflows, discounted at the cost of capital. Rule: Accept if NPV > 0. It is the gold standard as it measures absolute wealth creation.\n- IRR (Internal Rate of Return): The discount rate that makes NPV = 0. Rule: Accept if IRR > Cost of Capital. Can have multiple IRRs if cash flows change signs.\n- Profitability Index (PI): PV of Inflows / PV of Outflows. Accepts if PI > 1. Useful for capital rationing.",
                simpleExplanation: "Payback asks: 'How fast do I get my money back?' NPV asks: 'In today's money, does this project make us richer?' IRR asks: 'What percentage return is this project actually giving us?'",
                advancedExplanation: "When comparing Mutually Exclusive projects, NPV and IRR can give conflicting rankings due to differences in project scale or timing of cash flows. In such conflicts, NPV ALWAYS prevails because it directly aligns with the goal of maximizing shareholder wealth. Reinvestment rate assumptions differ: NPV assumes intermediate cash flows are reinvested at the firm's cost of capital (realistic), while IRR assumes reinvestment at the IRR itself (often overly optimistic).",
                realWorldExamples: [
                  "A software company evaluates building a new data center. They project cash flows for 10 years, discount them at their 8% WACC, and find a positive NPV, greenlighting the project.",
                  "Venture capitalists heavily use IRR to evaluate the performance of their startup portfolios."
                ],
                visualExplanationHints: [
                  "A timeline showing initial outflow at T=0, and positive cash inflows at T=1, T=2, T=3, with arrows curving back to T=0 being 'discounted'.",
                  "A graph of NPV profile showing NPV on the Y-axis and Discount Rate on the X-axis. Where the curve crosses the X-axis is the IRR."
                ],
                memoryTricks: [
                  "NPV > 0 = Accept (Adds Value).",
                  "IRR > Cost of Capital = Accept (Earning more than it costs to borrow).",
                  "PI = NPV's cousin (Division instead of Subtraction)."
                ],
                conceptMaps: ["Capital Budgeting -> [Traditional: Payback, ARR] vs [Modern/Discounted: NPV, IRR, PI]."],
                dependencyGraph: ["Time Value of Money (TVM)"],
                learningObjectives: [
                  "Calculate Payback, ARR, NPV, IRR, and PI for given cash flow streams.",
                  "Apply decision rules for each technique to accept or reject projects.",
                  "Explain why NPV is theoretically superior to IRR and Payback."
                ],
                difficultyLevel: 5,
                estimatedStudyTime: 150,
                revisionStrategy: "Practice calculating NPV and Payback for unequal cash flows. Understand the interpolation formula for calculating IRR manually.",
                examStrategy: "If cash flows include depreciation, remember to ADD depreciation back to Net Profit to get Cash Flows before calculating NPV or Payback. (Cash Flow = Net Profit After Tax + Depreciation).",
                pyqMapping: ["Calculate NPV and IRR for a project with an initial outlay of Rs 1,00,000 and 5 years of cash flows.", "Discuss the conflict between NPV and IRR."],
                weightage: 25,
                frequentlyAskedQuestions: [
                  {
                    q: "Why do we use Cash Flows instead of Accounting Profit in NPV?",
                    a: "Accounting profit includes non-cash items (like depreciation) and accruals. Capital budgeting relies on the actual timing of cash entering or leaving the firm."
                  },
                  {
                    q: "What is Capital Rationing?",
                    a: "A situation where a firm has more positive NPV projects than it has funds to invest. The Profitability Index (PI) is used here to rank projects by 'bang for buck'."
                  }
                ],
                commonMistakes: [
                  "Using accounting profit instead of cash flows for NPV calculations.",
                  "Forgetting to discount cash flows when calculating the 'Discounted Payback Period'.",
                  "Confusing the Cost of Capital (Discount Rate) with IRR."
                ],
                typicalMisconceptions: [
                  "Assuming IRR is better because percentages are easier to understand. NPV is technically superior because it handles scale differences and changing reinvestment rates better."
                ]
              },
              intelligence: {
                difficultyPrediction: 85,
                failureProbability: 40,
                averageStudyTime: 150,
                expectedMarks: 20,
                weightagePrediction: 25,
                topicDependency: "High",
                conceptConfidence: 65,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 3,
                retentionScore: 60,
                placementScore: 95,
                interviewScore: 90,
                learningPriority: 10,
                careerMapping: ["Corporate Finance Manager", "Private Equity Analyst", "Management Consultant"]
              }
            }
          ]
        }
      ]
    }
  ],
  formulas: [
    {
      name: "Current Ratio",
      formula: "Current Assets / Current Liabilities",
      description: "Measures ability to pay short-term obligations."
    },
    {
      name: "Quick (Acid-Test) Ratio",
      formula: "(Current Assets - Inventory - Prepaid Expenses) / Current Liabilities",
      description: "Stringent measure of liquidity."
    },
    {
      name: "Net Present Value (NPV)",
      formula: "Σ [ CF_t / (1 + r)^t ] - Initial Investment",
      description: "Where CF_t = Cash flow at time t, r = discount rate."
    },
    {
      name: "Accounting Rate of Return (ARR)",
      formula: "Average Annual Profit After Tax / Average Investment",
      description: "Average Investment = (Initial Investment + Salvage Value) / 2"
    }
  ],
  codeSnippets: [
    {
      title: "Calculate NPV in Python",
      language: "python",
      code: "def calculate_npv(rate, cash_flows):\n    npv = 0\n    for t, cf in enumerate(cash_flows):\n        npv += cf / ((1 + rate) ** t)\n    return npv\n\n# Example: [-1000, 300, 400, 500, 600]\nprint(calculate_npv(0.10, [-1000, 300, 400, 500, 600]))",
      explanation: "A simple implementation of the NPV formula iterating over an array of cash flows where index 0 represents the initial outlay (negative value)."
    }
  ],
  pyqs: [
    {
      year: 2022,
      question: "Distinguish between Perfect Competition and Monopoly with reference to price determination.",
      marks: 10,
      topicId: "perfect-competition-and-monopoly"
    },
    {
      year: 2021,
      question: "A project requires an initial investment of Rs. 50,000 and generates cash flows of Rs. 15,000 annually for 5 years. Calculate NPV at a 10% discount rate.",
      marks: 8,
      topicId: "capital-budgeting-techniques"
    }
  ],
  quizBank: [
    {
      question: "Which market structure is characterized by a kinked demand curve?",
      options: ["Perfect Competition", "Monopoly", "Monopolistic Competition", "Oligopoly"],
      correctAnswer: "Oligopoly",
      explanation: "The kinked demand curve explains price rigidity in oligopolistic markets."
    },
    {
      question: "If the NPV of a project is zero, the project's IRR is:",
      options: ["Greater than the cost of capital", "Less than the cost of capital", "Equal to the cost of capital", "Zero"],
      correctAnswer: "Equal to the cost of capital",
      explanation: "IRR is defined as the exact discount rate that forces the NPV to equal zero."
    }
  ],
  flashcards: [
    {
      front: "What does the Du Pont Analysis break down?",
      back: "Return on Equity (ROE) into Profit Margin, Asset Turnover, and Financial Leverage."
    },
    {
      front: "Define Deadweight Loss in Monopoly.",
      back: "The loss of economic efficiency (consumer + producer surplus) when equilibrium for a good or service is not Pareto optimal, caused by restricted output."
    }
  ],
  labs: [],
  viva: [
    {
      question: "Why might a highly profitable company go bankrupt?",
      answer: "Due to poor liquidity. If profits are tied up in inventory and unpaid receivables, the company may lack the actual cash to pay its immediate creditors."
    },
    {
      question: "Why is NPV preferred over IRR?",
      answer: "NPV deals better with mutually exclusive projects, differing scales of investment, and has a more realistic reinvestment rate assumption (cost of capital vs IRR)."
    }
  ],
  roadmap: [
    "Understand basic microeconomic concepts and Demand/Supply.",
    "Master Market Structures (Unit 1) focusing on graphs and profit max rules.",
    "Learn the double-entry accounting system and GAAP.",
    "Practice constructing Trading, P&L, and Balance Sheets.",
    "Memorize and interpret Financial Ratios (Liquidity, Solvency, Activity, Profitability).",
    "Grasp Time Value of Money (TVM) concepts.",
    "Master Capital Budgeting techniques (NPV, IRR) and their calculations."
  ]
};
