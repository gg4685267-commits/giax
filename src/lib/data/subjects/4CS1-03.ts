// @ts-nocheck
import { SubjectDataset } from '../../../../src/types/academic-engine';

export const ManagerialEconomicsDataset: SubjectDataset = {
  id: "4CS1-03",
  title: "Managerial Economics and Financial Accounting",
  description: "Comprehensive dataset covering Managerial Economics and Financial Accounting including basic economic concepts, demand/supply, production/cost, market structure, and financial statements.",
  units: [
    {
      id: "unit-1",
      title: "Introduction",
      chapters: [
        {
          id: "chapter-1-1",
          title: "Introduction to Economics",
          description: "Meaning, nature and scope of economics",
          topics: [
            {
              id: "topic-1-1-1",
              title: "Meaning and Nature of Economics",
              content: `
Economics is a social science concerned with the production, distribution, and consumption of goods and services. It studies how individuals, businesses, governments, and nations make choices about how to allocate resources. Economics can generally be broken down into macroeconomics, which concentrates on the behavior of the economy as a whole, and microeconomics, which focuses on individual people and businesses.

**Nature of Economics:**
- **Science or Art:** Economics is both a science (systematic body of knowledge) and an art (practical application of knowledge).
- **Positive or Normative:** Positive economics deals with 'what is' (facts), while normative economics deals with 'what ought to be' (judgments).
- **Micro vs Macro:** Microeconomics studies individual units, while macroeconomics studies the economy as an aggregate.

**Managerial Economics:**
Managerial economics bridges economic theory and economics in practice. It involves the application of economic theory and methodology to business administration practice.
`,
              formulas: [],
              realWorldExamples: [
                "A company deciding whether to produce goods internally or buy them from an external supplier using cost-benefit analysis."
              ],
              pyqs: [
                {
                  year: 2021,
                  question: "Define Economics and explain its nature and scope.",
                  marks: 5
                }
              ]
            }
          ],
          mcqs: [
            {
              question: "Economics is a science of wealth. Who gave this definition?",
              options: ["Adam Smith", "Alfred Marshall", "Lionel Robbins", "Paul Samuelson"],
              correctOptionIndex: 0,
              explanation: "Adam Smith, the father of modern economics, defined economics as the science of wealth in his book 'The Wealth of Nations'."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the difference between positive and normative economics?",
              answer: "Positive economics describes 'what is' using objective analysis and facts, whereas normative economics prescribes 'what ought to be' based on subjective value judgments."
            }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      title: "Basic Economic Concepts",
      chapters: [
        {
          id: "chapter-2-1",
          title: "Scarcity and National Income",
          description: "Scarcity, opportunity cost, and concepts of National Income",
          topics: [
            {
              id: "topic-2-1-1",
              title: "Scarcity and Opportunity Cost",
              content: `
**Scarcity:**
Scarcity is the fundamental economic problem of having seemingly unlimited human wants in a world of limited resources. It states that society has insufficient productive resources to fulfill all human wants and needs.

**Opportunity Cost:**
The opportunity cost of a choice is the value of the best alternative forgone. Where there is no choice, there is no opportunity cost. In business, opportunity cost is a critical concept in making decisions.
`,
              formulas: [
                "Opportunity Cost = Return on Most Lucrative Option - Return on Chosen Option"
              ],
              realWorldExamples: [
                "If a student spends 3 hours studying instead of working a part-time job that pays ₹500/hour, the opportunity cost is ₹1500."
              ],
              pyqs: [
                {
                  year: 2020,
                  question: "Explain the concept of Opportunity Cost with a suitable example.",
                  marks: 4
                }
              ]
            },
            {
              id: "topic-2-1-2",
              title: "Concepts of National Income",
              content: `
National income is the total value a country's final output of all new goods and services produced in one year.

**Key Concepts:**
- **Gross Domestic Product (GDP):** Total market value of all final goods and services produced within the domestic territory of a country during a given year.
- **Gross National Product (GNP):** GDP plus net factor income from abroad.
- **Net National Product (NNP):** GNP minus depreciation.
- **Personal Income (PI):** The total money income received by individuals and households of a country before personal taxes.
- **Disposable Income (DI):** Personal income minus personal taxes. It's the income available for consumption and saving.
`,
              formulas: [
                "GNP = GDP + Net Factor Income from Abroad",
                "NNP = GNP - Depreciation",
                "National Income (NI) = NNP at factor cost"
              ],
              realWorldExamples: [
                "The GDP of India is calculated by adding up consumption, investment, government spending, and net exports over a financial year."
              ],
              pyqs: [
                {
                  year: 2022,
                  question: "Differentiate between GDP and GNP. Explain the methods to measure National Income.",
                  marks: 10
                }
              ]
            }
          ],
          mcqs: [
            {
              question: "Net National Product (NNP) is equal to:",
              options: ["GNP - Depreciation", "GDP + Net Factor Income", "GNP + Depreciation", "National Income - Taxes"],
              correctOptionIndex: 0,
              explanation: "NNP is obtained by subtracting depreciation (consumption of fixed capital) from GNP."
            },
            {
              question: "The problem of scarcity arises because:",
              options: ["Resources are unlimited", "Human wants are unlimited", "Resources are scarce relative to wants", "Both B and C"],
              correctOptionIndex: 3,
              explanation: "Scarcity exists because human wants are practically unlimited, but the resources to satisfy them are limited."
            }
          ],
          vivaQuestions: [
            {
              question: "Why do we deduct depreciation to calculate NNP?",
              answer: "Depreciation represents the wear and tear of capital goods used in production. Deducting it gives a more accurate measure of the net addition to an economy's wealth."
            },
            {
              question: "Can you give an example of opportunity cost in software development?",
              answer: "If a development team decides to build a new feature instead of fixing technical debt, the opportunity cost is the time and resources that could have been saved by resolving the technical debt."
            }
          ]
        }
      ]
    },
    {
      id: "unit-3",
      title: "Demand and Supply Analysis",
      chapters: [
        {
          id: "chapter-3-1",
          title: "Demand Analysis",
          description: "Law of demand, elasticity, and forecasting",
          topics: [
            {
              id: "topic-3-1-1",
              title: "Law of Demand",
              content: `
The **Law of Demand** states that, all other factors being equal (ceteris paribus), the quantity demanded of a good falls when its price rises, and vice versa.

**Determinants of Demand:**
- Price of the commodity
- Prices of related goods (Substitutes and Complements)
- Income of consumers
- Tastes and preferences
- Expectations of future prices

**Exceptions to Law of Demand:**
- **Giffen Goods:** Inferior goods whose demand increases as price increases.
- **Veblen Goods:** Status symbol goods whose demand increases as price increases.
`,
              formulas: [
                "Qd = a - bP (Linear demand function, where Qd is quantity demanded, P is price)"
              ],
              realWorldExamples: [
                "During festival sales, when the prices of electronics drop, the demand usually surges significantly."
              ],
              pyqs: [
                {
                  year: 2019,
                  question: "State and explain the Law of Demand. What are its exceptions?",
                  marks: 8
                }
              ]
            },
            {
              id: "topic-3-1-2",
              title: "Elasticity of Demand",
              content: `
**Elasticity of Demand** measures the responsiveness of the quantity demanded of a good to a change in its price or other determinants.

**Types:**
1. **Price Elasticity of Demand (PED):** Responsiveness to change in price.
2. **Income Elasticity of Demand (YED):** Responsiveness to change in consumer income.
3. **Cross Elasticity of Demand (XED):** Responsiveness to change in the price of a related good.

**Degrees of PED:**
- Perfectly Elastic (Ed = ∞)
- Perfectly Inelastic (Ed = 0)
- Unitary Elastic (Ed = 1)
- Relatively Elastic (Ed > 1)
- Relatively Inelastic (Ed < 1)
`,
              formulas: [
                "PED = % Change in Quantity Demanded / % Change in Price",
                "PED = (ΔQ / ΔP) * (P / Q)"
              ],
              realWorldExamples: [
                "Life-saving drugs like Insulin have perfectly inelastic demand; changes in price do not significantly affect quantity demanded."
              ],
              pyqs: [
                {
                  year: 2021,
                  question: "What is Price Elasticity of Demand? Explain the different methods of measuring it.",
                  marks: 10
                }
              ]
            },
            {
              id: "topic-3-1-3",
              title: "Demand Forecasting",
              content: `
**Demand Forecasting** is the process of predicting future customer demand over a defined period, using historical data and other information.

**Methods:**
1. **Qualitative Methods:** Expert opinion, Delphi method, Sales force composite, Consumer surveys.
2. **Quantitative Methods:** Time series analysis, Moving averages, Exponential smoothing, Econometric models (Regression analysis).
`,
              formulas: [],
              realWorldExamples: [
                "An e-commerce platform uses historical sales data to forecast the demand for winter clothes ahead of the season to manage inventory."
              ],
              pyqs: [
                {
                  year: 2020,
                  question: "Discuss the various quantitative methods of demand forecasting.",
                  marks: 6
                }
              ]
            }
          ],
          mcqs: [
            {
              question: "If a 10% increase in price leads to a 20% decrease in quantity demanded, the price elasticity of demand is:",
              options: ["0.5", "2", "1", "-0.5"],
              correctOptionIndex: 1,
              explanation: "PED = % Change in Q / % Change in P = 20% / 10% = 2. Demand is relatively elastic."
            }
          ],
          vivaQuestions: [
            {
              question: "What is a Giffen Good?",
              answer: "A Giffen good is a low-income, non-luxury product for which demand increases as the price increases and vice versa, violating standard economic logic."
            }
          ]
        },
        {
          id: "chapter-3-2",
          title: "Supply Analysis",
          description: "Law of supply and equilibrium",
          topics: [
            {
              id: "topic-3-2-1",
              title: "Law of Supply",
              content: `
The **Law of Supply** states that, all other factors being equal, an increase in price results in an increase in quantity supplied.

**Determinants of Supply:**
- Cost of production
- Technology changes
- Taxes and subsidies
- Prices of other goods
- Number of sellers
`,
              formulas: [
                "Qs = c + dP (Linear supply function, where Qs is quantity supplied, P is price)"
              ],
              realWorldExamples: [
                "When the market price of wheat increases, farmers allocate more land to grow wheat, increasing the supply."
              ],
              pyqs: []
            },
            {
              id: "topic-3-2-2",
              title: "Market Equilibrium",
              content: `
**Market Equilibrium** occurs where the quantity demanded equals the quantity supplied. The corresponding price is the equilibrium price, and the quantity is the equilibrium quantity.

Changes in demand and supply shift the respective curves, leading to a new equilibrium.
`,
              formulas: [
                "At Equilibrium: Qd = Qs"
              ],
              realWorldExamples: [
                "Ride-sharing apps use surge pricing to reach equilibrium when demand (riders) exceeds supply (drivers) in a specific area."
              ],
              pyqs: [
                {
                  year: 2018,
                  question: "Explain how price is determined under market equilibrium using demand and supply curves.",
                  marks: 5
                }
              ]
            }
          ],
          mcqs: [
            {
              question: "Market equilibrium is the point where:",
              options: ["Demand > Supply", "Supply > Demand", "Demand = Supply", "Price is zero"],
              correctOptionIndex: 2,
              explanation: "Equilibrium is the state where market supply and demand balance each other."
            }
          ],
          vivaQuestions: [
            {
              question: "What happens if the current price is above the equilibrium price?",
              answer: "There will be a surplus (excess supply) in the market, which will exert downward pressure on the price until it reaches the equilibrium level."
            }
          ]
        }
      ]
    },
    {
      id: "unit-4",
      title: "Production and Cost Analysis",
      chapters: [
        {
          id: "chapter-4-1",
          title: "Production Analysis",
          description: "Production functions, returns to scale, isoquants",
          topics: [
            {
              id: "topic-4-1-1",
              title: "Production Function and Returns to Scale",
              content: `
The **Production Function** shows the technological relationship between maximum physical output and the quantity of inputs (capital and labor).

**Short Run vs Long Run:**
- **Short Run:** At least one input is fixed (usually capital). Leads to the Law of Variable Proportions.
- **Long Run:** All inputs are variable. Leads to Returns to Scale.

**Returns to Scale:**
1. **Increasing Returns to Scale (IRS):** Output increases by a larger proportion than the increase in inputs.
2. **Constant Returns to Scale (CRS):** Output increases by the same proportion as the increase in inputs.
3. **Decreasing Returns to Scale (DRS):** Output increases by a smaller proportion than the increase in inputs.
`,
              formulas: [
                "Q = f(K, L) where Q is output, K is capital, L is labor"
              ],
              realWorldExamples: [
                "A software startup doubling its team size and resulting in tripling its feature output experiences increasing returns to scale due to specialization."
              ],
              pyqs: [
                {
                  year: 2022,
                  question: "State and explain the Law of Variable Proportions with the help of a diagram.",
                  marks: 8
                }
              ]
            },
            {
              id: "topic-4-1-2",
              title: "Isoquants",
              content: `
An **Isoquant** (or equal product curve) is a curve that represents all the combinations of two inputs (e.g., labor and capital) that produce a given level of output.

**Properties of Isoquants:**
- Convex to the origin.
- Downward sloping from left to right.
- Higher isoquant represents a higher level of output.
- Isoquants cannot intersect each other.
`,
              formulas: [
                "Marginal Rate of Technical Substitution (MRTS) = -ΔK/ΔL = MPL/MPK"
              ],
              realWorldExamples: [
                "A manufacturer deciding between using 10 automated robots and 5 human workers vs. 5 robots and 20 human workers to produce the same number of cars."
              ],
              pyqs: [
                {
                  year: 2019,
                  question: "What are Isoquants? Explain their properties.",
                  marks: 6
                }
              ]
            }
          ],
          mcqs: [
            {
              question: "The Law of Variable Proportions applies to:",
              options: ["Short run only", "Long run only", "Both short and long run", "Neither"],
              correctOptionIndex: 0,
              explanation: "The Law of Variable Proportions operates in the short run when at least one factor of production is fixed."
            }
          ],
          vivaQuestions: [
            {
              question: "Define Marginal Rate of Technical Substitution (MRTS).",
              answer: "MRTS is the rate at which a firm can substitute one input for another while keeping the level of output constant."
            }
          ]
        },
        {
          id: "chapter-4-2",
          title: "Cost Analysis",
          description: "Cost concepts and curves",
          topics: [
            {
              id: "topic-4-2-1",
              title: "Types of Costs",
              content: `
Understanding different cost concepts is vital for decision making.

- **Fixed Cost (FC):** Costs that do not vary with output (e.g., rent).
- **Variable Cost (VC):** Costs that vary directly with output (e.g., raw materials).
- **Total Cost (TC):** FC + VC.
- **Average Cost (AC):** TC / Q.
- **Marginal Cost (MC):** The addition to total cost from producing one more unit of output.
- **Opportunity Cost:** Value of the next best alternative.
- **Sunk Cost:** Costs that have already been incurred and cannot be recovered.
`,
              formulas: [
                "TC = TFC + TVC",
                "ATC = AFC + AVC",
                "MC = ΔTC / ΔQ"
              ],
              realWorldExamples: [
                "In a cloud computing business, purchasing server hardware is a fixed cost, while the electricity to run them scales up with usage (variable cost)."
              ],
              pyqs: [
                {
                  year: 2021,
                  question: "Explain the relationship between Average Cost (AC) and Marginal Cost (MC) with a diagram.",
                  marks: 8
                }
              ]
            }
          ],
          mcqs: [
            {
              question: "Which cost curve is U-shaped?",
              options: ["Average Fixed Cost", "Marginal Cost", "Average Total Cost", "Both B and C"],
              correctOptionIndex: 3,
              explanation: "Both AC and MC curves are generally U-shaped due to the Law of Variable Proportions."
            }
          ],
          vivaQuestions: [
            {
              question: "Why does the Average Fixed Cost curve never touch the X-axis?",
              answer: "Because Fixed Cost is a positive constant, AFC (FC/Q) approaches zero as Q becomes very large, but never actually reaches zero."
            }
          ]
        }
      ]
    },
    {
      id: "unit-5",
      title: "Market Structure and Pricing Theory",
      chapters: [
        {
          id: "chapter-5-1",
          title: "Market Structures",
          description: "Perfect Competition, Monopoly, Monopolistic, Oligopoly",
          topics: [
            {
              id: "topic-5-1-1",
              title: "Perfect Competition and Monopoly",
              content: `
**Perfect Competition:**
A market structure characterized by a large number of buyers and sellers of a homogeneous product, perfect knowledge, and free entry and exit of firms. Firms are price takers.
- Condition for equilibrium: MR = MC and MC cuts MR from below.

**Monopoly:**
A market structure characterized by a single seller of a unique product with no close substitutes, and high barriers to entry. The firm is a price maker.
- Can practice Price Discrimination (charging different prices to different consumers for the same good).
`,
              formulas: [
                "Profit Maximization Condition: Marginal Revenue (MR) = Marginal Cost (MC)"
              ],
              realWorldExamples: [
                "Agricultural markets often resemble perfect competition, while a local utility provider (like water supply) operates as a natural monopoly."
              ],
              pyqs: [
                {
                  year: 2020,
                  question: "How is price determined under Perfect Competition in the short and long run?",
                  marks: 10
                },
                {
                  year: 2018,
                  question: "What is Price Discrimination? Under what conditions is it possible and profitable?",
                  marks: 8
                }
              ]
            },
            {
              id: "topic-5-1-2",
              title: "Monopolistic Competition and Oligopoly",
              content: `
**Monopolistic Competition:**
Many sellers offering differentiated products. Firms have some control over price. Free entry and exit lead to normal profits in the long run. Example: Restaurants, FMCG products.

**Oligopoly:**
A market with a few dominant sellers. Characteristics include mutual interdependence, sticky prices (kinked demand curve model), and significant barriers to entry.
- Cartel formation is common (e.g., OPEC).
`,
              formulas: [],
              realWorldExamples: [
                "The smartphone market (Apple vs Samsung) or telecom industry is an example of an Oligopoly. The fast-food industry (burger chains) represents Monopolistic Competition."
              ],
              pyqs: [
                {
                  year: 2022,
                  question: "Explain the characteristic features of an Oligopoly market.",
                  marks: 6
                }
              ]
            }
          ],
          mcqs: [
            {
              question: "Under perfect competition, the demand curve facing an individual firm is:",
              options: ["Downward sloping", "Upward sloping", "Perfectly elastic (horizontal)", "Perfectly inelastic (vertical)"],
              correctOptionIndex: 2,
              explanation: "Because an individual firm is a price taker, it can sell any quantity at the market-determined price, making the demand curve perfectly elastic."
            },
            {
              question: "A kinked demand curve is a feature of:",
              options: ["Monopoly", "Oligopoly", "Monopsony", "Perfect Competition"],
              correctOptionIndex: 1,
              explanation: "The kinked demand curve model explains price rigidity in an oligopolistic market."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the main difference between perfect competition and monopolistic competition?",
              answer: "The main difference is product differentiation. Perfect competition has homogeneous products, while monopolistic competition features differentiated products."
            }
          ]
        }
      ]
    },
    {
      id: "unit-6",
      title: "Financial Statement Analysis",
      chapters: [
        {
          id: "chapter-6-1",
          title: "Introduction to Financial Accounting",
          description: "Balance sheet, income statement, and ratio analysis",
          topics: [
            {
              id: "topic-6-1-1",
              title: "Understanding Financial Statements",
              content: `
Financial statements are formal records of the financial activities and position of a business.

**Core Statements:**
1. **Balance Sheet (Statement of Financial Position):** Shows assets, liabilities, and shareholders' equity at a specific point in time. Based on the equation: Assets = Liabilities + Equity.
2. **Income Statement (Profit and Loss Statement):** Shows revenues and expenses over a period, resulting in net income or net loss.
3. **Cash Flow Statement:** Shows the inflows and outflows of cash from operating, investing, and financing activities.
`,
              formulas: [
                "Assets = Liabilities + Shareholder's Equity",
                "Net Income = Total Revenue - Total Expenses"
              ],
              realWorldExamples: [
                "An investor analyzing a tech company's Balance Sheet to see how much cash it has on hand before investing in its stock."
              ],
              pyqs: [
                {
                  year: 2019,
                  question: "What is a Balance Sheet? Discuss its major components.",
                  marks: 8
                }
              ]
            },
            {
              id: "topic-6-1-2",
              title: "Ratio Analysis",
              content: `
**Ratio Analysis** involves calculating financial ratios to evaluate various aspects of a company's operational and financial performance.

**Key Ratios:**
1. **Liquidity Ratios:** Measure ability to meet short-term obligations.
   - Current Ratio = Current Assets / Current Liabilities
   - Quick Ratio = (Current Assets - Inventory) / Current Liabilities
2. **Profitability Ratios:** Measure ability to generate profit relative to revenue or assets.
   - Net Profit Margin = (Net Profit / Revenue) * 100
   - Return on Equity (ROE) = Net Income / Shareholder's Equity
3. **Solvency Ratios:** Measure ability to meet long-term obligations.
   - Debt-to-Equity Ratio = Total Debt / Total Equity
4. **Activity Ratios:** Measure efficiency in utilizing assets.
   - Inventory Turnover Ratio = Cost of Goods Sold / Average Inventory
`,
              formulas: [
                "Current Ratio = Current Assets / Current Liabilities",
                "Quick Ratio = (Current Assets - Inventory) / Current Liabilities",
                "Debt to Equity Ratio = Total Debt / Total Equity",
                "Net Profit Margin = (Net Income / Revenue) * 100"
              ],
              realWorldExamples: [
                "Banks calculate the Debt-to-Equity ratio of a corporation before deciding whether to approve a large loan."
              ],
              pyqs: [
                {
                  year: 2021,
                  question: "Define Ratio Analysis. Explain any two profitability and liquidity ratios.",
                  marks: 10
                },
                {
                  year: 2020,
                  question: "A firm has Current Assets of ₹5,00,000 and Current Liabilities of ₹2,50,000. Calculate its Current Ratio. What does it signify?",
                  marks: 4
                }
              ]
            }
          ],
          mcqs: [
            {
              question: "The fundamental accounting equation is:",
              options: ["Assets = Liabilities - Equity", "Assets = Liabilities + Equity", "Liabilities = Assets + Equity", "Equity = Assets + Liabilities"],
              correctOptionIndex: 1,
              explanation: "The balance sheet is based on the equation Assets = Liabilities + Equity."
            },
            {
              question: "Which ratio indicates a company's ability to pay off its short-term liabilities without relying on the sale of inventory?",
              options: ["Current Ratio", "Debt to Equity Ratio", "Quick Ratio (Acid Test)", "Gross Profit Margin"],
              correctOptionIndex: 2,
              explanation: "The Quick Ratio excludes inventory from current assets because inventory might not be easily convertible to cash quickly."
            }
          ],
          vivaQuestions: [
            {
              question: "What is an ideal Current Ratio?",
              answer: "An ideal current ratio is generally considered to be 2:1, meaning the company has twice as many current assets as current liabilities, indicating strong short-term liquidity."
            }
          ]
        }
      ]
    }
  ]
};
