const STORAGE = { users: "dqh_users_v1", current: "dqh_current_v1", scores: "dqh_scores_v1" };

const QUIZ_SOURCE = {
  Excel: [
    ["Which formula adds numbers in a range?","SUM","COUNT","MAX","AVERAGE",0,"SUM adds numeric values in the selected range.","Basic"],
    ["Which function counts cells that contain numbers?","COUNTA","COUNT","COUNTBLANK","SUM",1,"COUNT counts cells containing numeric values.","Basic"],
    ["Which symbol makes both row and column absolute in a reference?","A1","A$1","$A$1","$A1",2,"Dollar signs before both the column and row lock both parts.","Basic"],
    ["Which feature summarizes data by categories?","PivotTable","Spell Check","Goal Seek","Freeze Panes",0,"PivotTables group and aggregate data interactively.","Basic"],
    ["Which function returns the current date?","NOW()","DATE()","TODAY()","DAY()",2,"TODAY() returns the current date; NOW() returns date and time.","Basic"],
    ["Which tool removes repeated records?","Sort","Remove Duplicates","Data Validation","Subtotal",1,"Remove Duplicates identifies repeated values across selected columns.","Basic"],
    ["Which chart is best for showing a trend over time?","Pie chart","Line chart","Doughnut chart","Radar chart",1,"Line charts are commonly used to show changes over ordered time periods.","Basic"],
    ["What does IF(test, value_if_true, value_if_false) do?","Sorts values","Tests a condition and returns one of two results","Counts blanks","Joins tables",1,"IF evaluates a logical test and returns the corresponding result.","Intermediate"],
    ["Which function adds values using multiple conditions?","SUMIF","SUMIFS","COUNTIFS","AVERAGE",1,"SUMIFS supports multiple criteria ranges and criteria.","Intermediate"],
    ["Which function handles lookup errors with a fallback value?","IFERROR","ISNUMBER","ROUND","SUBTOTAL",0,"IFERROR returns a chosen alternative when a formula evaluates to an error.","Intermediate"],
    ["What does XLOOKUP search by default?","Only the last column","A lookup array and returns a corresponding result","Only numeric values","Only sorted data",1,"XLOOKUP searches a specified lookup array and returns a value from a corresponding return array.","Intermediate"],
    ["Which feature restricts entries to a defined list?","Conditional Formatting","Data Validation","Flash Fill","Text to Columns",1,"Data Validation can restrict input to a list, number range, date, or other rule.","Intermediate"],
    ["What does the formula =COUNTIF(A2:A20,\">10\") count?","Values equal to 10","Cells greater than 10","All nonblank cells","Text cells containing 10",1,"COUNTIF counts cells in the range that meet the supplied criterion.","Intermediate"],
    ["Which function returns the position of a value in a range?","INDEX","MATCH","CHOOSE","OFFSET",1,"MATCH returns the relative position of a matching item in a range.","Intermediate"],
    ["What is the result of =ROUND(12.678,1)?","12.6","12.7","12.68","13",1,"Rounding to one decimal place gives 12.7.","Advanced"],
    ["Which combination can return a value at a row/column intersection?","INDEX with MATCH","SUM with COUNT","LEFT with RIGHT","NOW with TODAY",0,"INDEX returns a value by position; MATCH can find the row or column position.","Advanced"],
    ["What does a structured reference such as Sales[Revenue] refer to?","A named worksheet","The Revenue column in the Sales table","A cell named Revenue","A chart series only",1,"Structured references use Excel table and column names.","Advanced"],
    ["Which function can aggregate while ignoring filtered-out rows?","SUBTOTAL","SUMPRODUCT","CONCAT","EXACT",0,"SUBTOTAL can perform calculations such as SUM while respecting filtered lists.","Advanced"],
    ["What does Power Query primarily provide in Excel?","A presentation editor","A repeatable data import and transformation workflow","A macro recorder only","A chart theme manager",1,"Power Query connects to sources and applies repeatable transformation steps.","Advanced"],
    ["A formula spills results into neighboring cells. What feature is being used?","Array constants only","Dynamic arrays","Circular references","Data tables",1,"Dynamic-array formulas can return multiple results that spill into adjacent cells.","Advanced"]
  ],
  SQL: [
    ["Which statement retrieves rows from a table?","SELECT","INSERT","UPDATE","DROP",0,"SELECT reads data from one or more tables.","Basic"],
    ["Which clause filters rows before aggregation?","HAVING","WHERE","ORDER BY","GROUP BY",1,"WHERE filters source rows before grouping and aggregation.","Basic"],
    ["Which clause sorts a result set?","SORT","ORDER BY","ARRANGE","GROUP BY",1,"ORDER BY sorts returned rows by one or more expressions.","Basic"],
    ["Which keyword removes duplicate rows from a result?","UNIQUE","DISTINCT","ONLY","CLEAN",1,"DISTINCT returns unique combinations of selected columns.","Basic"],
    ["Which aggregate function counts rows, including rows with NULL in a column?","COUNT(column)","COUNT(*)","SUM(*)","AVG(*)",1,"COUNT(*) counts rows regardless of NULL values in individual columns.","Basic"],
    ["Which JOIN keeps every row from the left table?","INNER JOIN","LEFT JOIN","RIGHT JOIN","CROSS JOIN",1,"LEFT JOIN preserves all left-side rows and fills unmatched right-side columns with NULL.","Basic"],
    ["Which constraint uniquely identifies each row?","FOREIGN KEY","CHECK","PRIMARY KEY","DEFAULT",2,"A primary key uniquely identifies each row and cannot be NULL.","Basic"],
    ["Which clause filters groups after aggregation?","WHERE","HAVING","ON","LIMIT",1,"HAVING filters grouped results, often using aggregate expressions.","Intermediate"],
    ["What does INNER JOIN return?","All rows from both tables","Only rows with matching join conditions","Only unmatched rows","A Cartesian product",1,"INNER JOIN returns rows for which the join condition matches in both inputs.","Intermediate"],
    ["What is a foreign key used for?","To encrypt a column","To reference a key in another or the same table","To sort records","To make every value unique by itself",1,"A foreign key enforces referential relationships between tables.","Intermediate"],
    ["Which expression replaces NULL with a fallback in standard SQL dialects that support it?","COALESCE(value, fallback)","ISNULL(value) = TRUE","NULLIF(value, fallback)","COUNT(value)",0,"COALESCE returns the first non-NULL expression in its argument list.","Intermediate"],
    ["Which operator tests whether a value falls within an inclusive range?","LIKE","BETWEEN","IN","EXISTS",1,"BETWEEN tests an inclusive lower and upper bound.","Intermediate"],
    ["What does GROUP BY department, region create?","One group per row","Groups for each distinct department-region combination","A sorted table only","A new table automatically",1,"Grouping by two columns creates groups for each distinct pair of values.","Intermediate"],
    ["Which query pattern finds records with no matching row in another table?","INNER JOIN only","LEFT JOIN then filter right key IS NULL","CROSS JOIN","GROUP BY without a condition",1,"A left anti-join pattern keeps left rows for which no right-side match exists.","Advanced"],
    ["What does ROW_NUMBER() OVER (PARTITION BY team ORDER BY score DESC) do?","Ranks rows across the entire database","Numbers rows within each team in descending score order","Counts teams","Aggregates scores by team",1,"PARTITION BY restarts numbering for each team; ORDER BY determines sequence.","Advanced"],
    ["Which window function assigns the same rank to tied values and leaves gaps?","ROW_NUMBER","RANK","DENSE_RANK","NTILE",1,"RANK gives ties the same rank and skips subsequent rank numbers.","Advanced"],
    ["What is a CTE introduced with?","CREATE TEMP","WITH","DECLARE TABLE","BEGIN QUERY",1,"A common table expression is defined using WITH before the main statement.","Advanced"],
    ["What is the main purpose of an index?","Guarantee no NULL values","Help the database locate rows more efficiently","Replace primary keys in all cases","Compress every query result",1,"Indexes can speed up data retrieval, though they add storage and write overhead.","Advanced"],
    ["Which ACID property means a transaction is all-or-nothing?","Consistency","Isolation","Atomicity","Durability",2,"Atomicity ensures a transaction completes fully or has no effect.","Advanced"],
    ["What does EXPLAIN commonly show?","The query execution plan","The table's full data","The database password","A backup schedule",0,"EXPLAIN helps inspect how the database plans to execute a query.","Advanced"]
  ],
  Python: [
    ["Which keyword defines a function?","func","def","function","lambda",1,"def introduces a named function definition.","Basic"],
    ["Which type is ordered and mutable?","tuple","set","list","frozenset",2,"Lists preserve order and can be modified after creation.","Basic"],
    ["What is the result of len([4, 7, 9])?","2","3","4","9",1,"The list contains three elements.","Basic"],
    ["Which data type stores True or False?","str","bool","float","dict",1,"bool is Python's Boolean type.","Basic"],
    ["Which loop iterates over items in a sequence?","for","try","with","class",0,"A for loop iterates over items from an iterable.","Basic"],
    ["Which collection stores key-value pairs?","list","tuple","dictionary","set",2,"Dictionaries map unique keys to values.","Basic"],
    ["What does range(3) generate?","1, 2, 3","0, 1, 2","0, 1, 2, 3","3 only",1,"range(3) generates 0, 1, and 2; the stop value is excluded.","Basic"],
    ["What does list.append(x) do?","Adds x to the end of the list","Sorts the list","Removes x","Returns the first item",0,"append adds one object to the end of a list.","Intermediate"],
    ["What does a Python dictionary's get(key) method do when the key is absent and no default is supplied?","Raises KeyError","Returns None","Returns zero","Creates the key",1,"dict.get returns None for a missing key unless a default is provided.","Intermediate"],
    ["Which statement handles an exception?","if/else","try/except","for/in","with/as",1,"try/except catches specified exceptions raised in the try block.","Intermediate"],
    ["What does [x*x for x in range(4)] produce?","[1, 4, 9, 16]","[0, 1, 4, 9]","[0, 2, 4, 6]","[0, 1, 2, 3]",1,"The comprehension squares 0, 1, 2, and 3.","Intermediate"],
    ["Which keyword creates an anonymous function expression?","def","yield","lambda","async",2,"lambda creates a small anonymous function.","Intermediate"],
    ["In pandas, which method reads a CSV into a DataFrame?","pd.load_csv()","pd.read_csv()","pd.csv()","pd.open()",1,"pandas.read_csv loads tabular data from a CSV file.","Intermediate"],
    ["What does df.isna().sum() commonly return?","Total rows only","Missing-value count for each column","Mean of each column","Duplicate rows",1,"isna marks missing values and sum counts them column-wise by default.","Advanced"],
    ["Which pandas method combines DataFrames using database-style keys?","concat only","merge","melt","pivot",1,"merge joins DataFrames using one or more key columns or indexes.","Advanced"],
    ["What does groupby('dept')['salary'].mean() calculate?","Total salary per employee","Average salary for each department","Maximum department name","Number of departments only",1,"The grouping partitions rows by department and mean aggregates salary in each group.","Advanced"],
    ["What is NumPy broadcasting?","Sending arrays over a network","Applying operations to compatible arrays of different shapes","Sorting arrays alphabetically","Converting every array to strings",1,"Broadcasting allows compatible shapes to participate in element-wise operations without manually copying data.","Advanced"],
    ["What is the typical time complexity of dictionary key lookup on average?","O(1)","O(n log n)","O(n²)","O(2ⁿ)",0,"Hash-table dictionary lookup is average-case constant time, though worst cases can be slower.","Advanced"],
    ["What does a generator yield?","All values stored at once","Values lazily as they are requested","Only dictionary keys","A sorted list",1,"Generators produce values iteratively, which can reduce memory use for large sequences.","Advanced"],
    ["Why use a virtual environment for a Python project?","To speed up the CPU","To isolate project dependencies","To convert Python to SQL","To remove all packages globally",1,"Virtual environments keep a project's installed packages separate from other projects.","Advanced"]
  ],
  "Power BI": [
    ["What does DAX stand for?","Data Analysis Expressions","Data Access XML","Digital Analytics Extension","Data Axis Exchange",0,"DAX is the formula language used in Power BI's tabular model.","Basic"],
    ["Which Power BI view is used to manage table relationships?","Report view","Model view","Reading view","Query view",1,"Model view displays tables and their relationships.","Basic"],
    ["What is Power Query mainly used for?","Transforming and preparing data","Designing logos","Writing DAX measures only","Managing user passwords",0,"Power Query connects to data sources and applies data preparation steps.","Basic"],
    ["Which visual is commonly used to compare categories?","Bar chart","Gauge","Card","Map only",0,"Bar charts make comparisons across categories easy to read.","Basic"],
    ["What does a slicer do in a report?","Filters report data interactively","Changes data types permanently","Creates relationships automatically","Exports a model",0,"A slicer is a visual filter users can interact with.","Basic"],
    ["Which DAX function adds values in a column?","SUM()","COUNTROWS()","RELATED()","FORMAT()",0,"SUM adds all numeric values in the specified column, subject to filter context.","Basic"],
    ["What is a report page?","A page containing report visuals","A database backup","A Power Query function","A DAX data type",0,"A report page is a canvas where visuals and filters are arranged.","Basic"],
    ["What is a DAX measure?","A calculation evaluated in filter context","A physical worksheet","A fixed imported column only","A data source credential",0,"Measures calculate results dynamically according to the current filter context.","Intermediate"],
    ["Which function counts rows in a table?","COUNTROWS()","COUNTAXIS()","ROWSUM()","TABLECOUNT()",0,"COUNTROWS returns the number of rows in a table expression.","Intermediate"],
    ["What does CALCULATE do in DAX?","Evaluates an expression in modified filter context","Deletes filters permanently","Creates a new database","Changes a column's data type",0,"CALCULATE modifies filter context for the expression it evaluates.","Intermediate"],
    ["What is a star schema?","A model with a central fact table linked to dimensions","A model with one flat text column","A report with five pages","A chart with star markers",0,"A star schema organizes analytical models around fact and dimension tables.","Intermediate"],
    ["What is row-level security designed to do?","Restrict data rows based on user identity or roles","Hide report titles","Compress images","Prevent refresh",0,"RLS limits which rows a user can see based on role rules and identity.","Intermediate"],
    ["Which relationship is generally preferred for a classic star schema dimension-to-fact link?","One-to-many","Many-to-many in every case","One-to-one only","No relationship",0,"A dimension row commonly relates to many fact rows through a one-to-many relationship.","Intermediate"],
    ["What is the difference between a calculated column and a measure?","A calculated column is stored per row; a measure is evaluated in filter context","They are always identical","A measure is stored for every row","A column can never use DAX",0,"Calculated columns are computed for rows and stored in the model; measures calculate at query time.","Advanced"],
    ["What does ALL(Product) commonly do inside a DAX calculation?","Removes filters from the Product table","Adds a product filter","Counts products","Creates a relationship",0,"ALL returns all rows of the specified table or column, removing its filters in the relevant context.","Advanced"],
    ["What is context transition in DAX?","Converting row context into filter context","Changing text to numbers","Switching report pages","Refreshing a data source",0,"CALCULATE can transform an existing row context into an equivalent filter context.","Advanced"],
    ["What is incremental refresh intended to improve?","Refresh only relevant partitions or recent data instead of reloading all history","Refresh visuals without data","Disable scheduled refresh","Replace DAX",0,"Incremental refresh reduces refresh work by partitioning data and refreshing selected periods.","Advanced"],
    ["Which storage mode is designed to query the source at report interaction time?","DirectQuery","Import","Enter Data","Static table",0,"DirectQuery sends queries to the underlying source rather than importing all data into the model.","Advanced"],
    ["What is a composite model?","A model combining more than one storage mode or source approach","A model with only one imported table","A report with multiple themes","A collection of bookmarks",0,"Composite models allow supported combinations such as Import and DirectQuery tables.","Advanced"],
    ["Why should bidirectional filtering be used carefully?","It can create ambiguous paths and unexpected filter behavior","It prevents all relationships","It removes all measures","It disables visuals",0,"Bidirectional filters can complicate propagation and create ambiguity in complex models.","Advanced"]
  ],
  Statistics: [
    ["Which measure is usually less affected by extreme outliers?","Mean","Median","Range","Variance",1,"The median depends on the middle ordered position and is more resistant to extreme values.","Basic"],
    ["What is the mode?","The most frequent value","The middle value","The arithmetic average","The largest value",0,"The mode is the value occurring most often.","Basic"],
    ["What does range measure?","Mean minus median","Maximum minus minimum","Total divided by count","Square root of variance",1,"Range is the difference between the maximum and minimum values.","Basic"],
    ["What is the probability of heads on one fair coin toss?","0","0.25","0.5","1",2,"Two equally likely outcomes give heads probability 1/2.","Basic"],
    ["What does a correlation of +1 represent?","Perfect positive linear association","Perfect negative linear association","No linear association","Proof of causation",0,"A coefficient of +1 represents perfect positive linear correlation, not causation.","Basic"],
    ["What does a histogram display?","Distribution of numeric data","Exact geographic routes","Parts of a whole only","Database relationships",0,"A histogram groups numeric observations into bins to show distribution shape.","Basic"],
    ["What is the arithmetic mean of 2, 4, and 6?","3","4","5","6",1,"(2 + 4 + 6) / 3 = 4.","Basic"],
    ["What does standard deviation describe?","Spread of values around the mean","Most frequent category","Number of missing rows","Strength of causation",0,"Standard deviation measures dispersion around the mean.","Intermediate"],
    ["If every observation is increased by 5, what happens to the mean?","It increases by 5","It doubles","It stays the same","It decreases by 5",0,"Adding a constant to every observation adds that constant to the mean.","Intermediate"],
    ["For a symmetric normal distribution, approximately what proportion lies within one standard deviation of the mean?","34%","68%","95%","99.7%",1,"The empirical rule gives approximately 68% within one standard deviation for a normal distribution.","Intermediate"],
    ["What does a p-value represent under a specified null model?","Probability of data at least as extreme as observed, assuming the null is true","Probability the null hypothesis is true","Probability the alternative is false","The effect size",0,"A p-value is calculated assuming the null hypothesis and model assumptions hold.","Intermediate"],
    ["What is a Type I error?","Failing to reject a false null","Rejecting a true null","Accepting every alternative","Using a small sample",1,"A Type I error is a false positive: rejecting a null hypothesis that is true.","Intermediate"],
    ["What is the main purpose of a confidence interval?","Provide a range of plausible parameter values under a procedure","Guarantee the sample mean","Show every raw observation","Prove causation",0,"A confidence interval gives an interval estimate with a stated long-run coverage property.","Intermediate"],
    ["What does the Central Limit Theorem describe for suitable independent samples?","The sampling distribution of the sample mean approaches normality as sample size grows","All raw data become normal","The population mean becomes zero","Every sample has the same values",0,"Under common conditions, standardized sample means approach a normal distribution as sample size increases.","Advanced"],
    ["What is the standard error of the sample mean when population SD is σ and sample size is n?","σ × n","σ / √n","σ / n²","√σ / n",1,"The standard error of the mean is σ divided by the square root of n.","Advanced"],
    ["What is multicollinearity in regression?","Strong linear relationships among predictors","A curved outcome variable","Missing values in the target","Perfectly random residuals",0,"Multicollinearity occurs when explanatory variables are strongly linearly related.","Advanced"],
    ["What does a 95% confidence level mean in repeated sampling?","About 95% of intervals from the procedure would contain the true parameter","There is a 95% probability this fixed interval contains the parameter","95% of data lie in the interval","The null is true 95% of the time",0,"The procedure has 95% long-run coverage under its assumptions.","Advanced"],
    ["What is heteroscedasticity?","Non-constant variance of regression errors","Perfectly normal predictors","No correlation among predictors","A constant regression slope",0,"Heteroscedasticity means error variance changes across levels of predictors or fitted values.","Advanced"],
    ["Why use a stratified sample?","Ensure important subgroups are represented","Guarantee no sampling error","Make all observations identical","Remove the need for a sample frame",0,"Stratification samples within defined subgroups to improve representation or precision.","Advanced"],
    ["What does statistical power measure?","Probability of detecting an effect when a specified effect exists","Probability of a Type I error","Size of the confidence interval only","Strength of correlation",0,"Power is the probability of rejecting the null under a specified alternative when that alternative is true.","Advanced"]
  ],
  "Data Analytics": [
    ["What is the first sensible step with an unfamiliar dataset?","Inspect its structure and understand the fields","Build a dashboard immediately","Delete all missing rows","Train a model immediately",0,"Inspect columns, types, definitions, size, and data quality before choosing an analysis.","Basic"],
    ["What is a duplicate record?","A repeated record that should be unique under the data rules","A blank cell","A calculated metric","A chart label",0,"Duplicates repeat records or key combinations that should represent one entity or event.","Basic"],
    ["What does EDA stand for?","Exploratory Data Analysis","External Data Access","Estimated Dataset Average","Electronic Data Archive",0,"EDA uses summaries and visuals to understand distributions, patterns, and anomalies.","Basic"],
    ["Which chart is useful for a numeric distribution?","Histogram","Pie chart","Network diagram","Logo",0,"Histograms group numeric values into bins and show the distribution shape.","Basic"],
    ["What is a KPI?","A key performance indicator","A database key","A programming language","A data type",0,"A KPI is a measurable indicator used to track progress toward an objective.","Basic"],
    ["What is a data dictionary?","Documentation describing fields, definitions, and formats","A list of passwords","A chart collection","A backup copy",0,"A data dictionary documents dataset columns, meanings, types, and allowed values.","Basic"],
    ["Why validate data after cleaning?","Confirm changes are correct and data remains usable","Make the file larger","Remove every unusual value","Avoid documentation",0,"Validation checks cleaning outcomes and guards against accidental data loss or errors.","Basic"],
    ["What is the purpose of a business question?","Define the decision or problem the analysis should address","Choose chart colors first","Guarantee a positive result","Replace data validation",0,"A clear business question focuses metrics, data selection, and analysis.","Intermediate"],
    ["What is an outlier?","An observation unusually distant from the rest of the data","A missing column name","A duplicate header","A calculated average",0,"An outlier is an observation that differs markedly from the overall pattern.","Intermediate"],
    ["When is median often preferable to mean for imputation?","When numeric data are skewed or contain influential outliers","When all values are identical","When the column is categorical","Whenever data are missing",0,"Median is more resistant to extreme values in skewed numeric distributions.","Intermediate"],
    ["What is data normalization in database design?","Organizing tables to reduce redundancy and update anomalies","Scaling every number between 0 and 1 only","Removing all nulls","Converting every field to text",0,"Database normalization structures relations to reduce unnecessary duplication and anomalies.","Intermediate"],
    ["What is cohort analysis?","Analyzing groups that share a starting event or time period","Sorting all rows alphabetically","Removing old customers","Combining unrelated metrics",0,"Cohorts group entities by a shared characteristic or event and track behavior over time.","Intermediate"],
    ["What is a leading indicator?","A metric that may signal future performance","A metric that only reports past outcomes","A duplicate record count","A database primary key",0,"Leading indicators can provide early signals about future outcomes.","Intermediate"],
    ["What is leakage in predictive modeling?","Using information unavailable at prediction time","Using too few charts","Converting dates to text","Having a large dataset",0,"Data leakage lets information from the target or future improperly enter model training.","Advanced"],
    ["Why split data into training and test sets?","Estimate performance on data not used to fit the model","Increase the number of features","Remove the target column permanently","Guarantee perfect accuracy",0,"A held-out test set helps assess generalization to unseen observations.","Advanced"],
    ["What is a confounding variable?","A factor related to both exposure and outcome that can distort an association","A random chart color","A duplicate row","A measure with no units",0,"A confounder can create or distort an observed relationship between variables.","Advanced"],
    ["What does Simpson's paradox describe?","A trend in groups can reverse or disappear when groups are combined","A model always overfits","A correlation must imply causation","A mean equals a median",0,"Aggregated data can show a different association from the subgroup-level patterns.","Advanced"],
    ["What is the purpose of an A/B test?","Compare outcomes between two assigned variants","Compare two unrelated historical databases","Remove outliers","Create a dashboard theme",0,"A/B testing compares outcomes for groups assigned different experiences or treatments.","Advanced"],
    ["Why document assumptions and limitations?","Make interpretation transparent and reproducible","Guarantee the analysis is unbiased","Avoid stakeholder review","Replace quality checks",0,"Documentation helps others understand scope, uncertainty, and conditions behind conclusions.","Advanced"],
    ["What is the difference between correlation and causation?","Correlation is association; causation means one factor produces a change in another","They always mean the same thing","Causation is measured only by a pie chart","Correlation proves a direct effect",0,"Association alone does not establish that changing one variable causes another to change.","Advanced"]
  ]
};
const QUIZZES = Object.fromEntries(Object.entries(QUIZ_SOURCE).map(([category, rows]) => [category, rows.map(([q,a,b,c,d,answer,e,level]) => ({q,o:[a,b,c,d],a:answer,e,level}))]));

const $ = id => document.getElementById(id);
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
let currentQuiz = null, questionIndex = 0, selectedAnswers = [], secondsLeft = 0, timerId = null, quizStartedAt = 0, authMode = "login", lastCategory = "";

function getCurrentUser(){ return read(STORAGE.current, null); }
function getUsers(){ return read(STORAGE.users, []); }
function getScores(){ return read(STORAGE.scores, []); }
function initials(name){ return (name || "S").trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase(); }
function escapeHTML(value){ return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

const categoryInfo = [
  {name:"Excel",desc:"Formulas, PivotTables and data cleaning",icon:"▦",color:"#eaf5ed",ink:"#23814d"},
  {name:"SQL",desc:"Queries, joins and database concepts",icon:"⌘",color:"#eaf2fa",ink:"#2868a6"},
  {name:"Python",desc:"Python basics, NumPy and pandas",icon:"⌁",color:"#fff4e5",ink:"#bd7b25"},
  {name:"Power BI",desc:"DAX, Power Query and dashboards",icon:"▥",color:"#fff6dc",ink:"#a77b17"},
  {name:"Statistics",desc:"Probability, averages and distributions",icon:"∑",color:"#f1edfb",ink:"#7558a8"},
  {name:"Data Analytics",desc:"Cleaning, EDA and analytical thinking",icon:"◫",color:"#e8f5f5",ink:"#267b7b"}
];

function renderCategories(){
  $("categoryGrid").innerHTML = categoryInfo.map(c=>`<button class="category-card" data-category="${escapeHTML(c.name)}"><span class="category-top" style="background:${c.color};color:${c.ink}">${c.icon}</span><h3>${escapeHTML(c.name)}</h3><p>${escapeHTML(c.desc)}</p><span class="category-bottom"><span>${QUIZZES[c.name].length} questions · Basic to Advanced</span><span>→</span></span></button>`).join("");
  document.querySelectorAll("[data-category]").forEach(btn=>btn.addEventListener("click",()=>startQuiz(btn.dataset.category)));
}
function renderAccount(){
  const user=getCurrentUser();
  $("headerUser").textContent=user?`Hi, ${user.name}`:"";
  $("loginOpen").classList.toggle("hidden",!!user);
  $("heroLogin").classList.toggle("hidden",!!user);
  $("logoutBtn").classList.toggle("hidden",!user);
}
function renderStats(){
  const scores=getScores(), attempts=scores.length;
  const avg=attempts?Math.round(scores.reduce((s,x)=>s+x.percent,0)/attempts):0;
  const best=attempts?Math.max(...scores.map(x=>x.percent)):0;
  const totalSeconds=scores.reduce((s,x)=>s+(x.duration||0),0);
  $("heroAttempts").textContent=attempts;
  $("heroAverage").textContent=avg+"%";
  $("heroBest").textContent=best+"%";
  $("progressCount").textContent=`${attempts} quiz${attempts===1?"":"zes"} completed`;
  $("progressAvg").textContent=avg+"%";
  $("progressBest").textContent=best+"%";
  $("progressTime").textContent=totalSeconds<60?`${totalSeconds}s`:`${Math.round(totalSeconds/60)} min`;
  $("progressMessage").textContent=attempts?"Keep practicing to improve your personal best.":"Start your first quiz to see your progress here.";
  renderLeaderboard();
}
function renderLeaderboard(){
  const scores=getScores().sort((a,b)=>b.percent-a.percent || b.correct-a.correct || a.duration-b.duration).slice(0,10);
  $("leaderboardRows").innerHTML=scores.length?scores.map((s,i)=>`<div class="leaderboard-row"><div class="rank-student"><span class="rank">${i+1}</span><span class="student-avatar">${escapeHTML(initials(s.name))}</span><span>${escapeHTML(s.name)}</span></div><span>${escapeHTML(s.category)}</span><span class="score">${s.percent}%</span></div>`).join(""):`<div class="empty-state">No scores yet. Complete a quiz to appear here.</div>`;
}
function openAuth(mode="login"){
  authMode=mode; updateAuthForm(); $("authError").textContent=""; $("authDialog").showModal();
}
function updateAuthForm(){
  const register=authMode==="register";
  $("authTitle").textContent=register?"Create your student profile":"Welcome back";
  $("showLogin").classList.toggle("active",!register);
  $("showRegister").classList.toggle("active",register);
  $("studentName").classList.toggle("hidden",!register);
  $("nameLabel").classList.toggle("hidden",!register);
  $("studentName").required=register;
  $("authSubmit").textContent=register?"Create account":"Login";
  $("studentPassword").autocomplete=register?"new-password":"current-password";
}
function handleAuth(event){
  event.preventDefault();
  const email=$("studentEmail").value.trim().toLowerCase(), password=$("studentPassword").value;
  const users=getUsers();
  if(authMode==="register"){
    const name=$("studentName").value.trim();
    if(name.length<2){$("authError").textContent="Please enter a name with at least 2 characters.";return;}
    if(users.some(u=>u.email===email)){$("authError").textContent="An account with this email already exists on this browser.";return;}
    users.push({name,email,password}); write(STORAGE.users,users); write(STORAGE.current,{name,email});
  }else{
    const user=users.find(u=>u.email===email&&u.password===password);
    if(!user){$("authError").textContent="Email or password is incorrect, or this browser has no account yet.";return;}
    write(STORAGE.current,{name:user.name,email:user.email});
  }
  $("authDialog").close(); $("authForm").reset(); renderAccount(); renderStats();
}
function logout(){localStorage.removeItem(STORAGE.current);renderAccount();}
function startQuiz(category){
  currentQuiz={category,questions:QUIZZES[category]};lastCategory=category;questionIndex=0;selectedAnswers=Array(QUIZZES[category].length).fill(null);secondsLeft=QUIZZES[category].length*30;quizStartedAt=Date.now();
  $("quizCategory").textContent=category.toUpperCase();$("quizTitle").textContent=category+" Practice Quiz";
  $("quizDialog").showModal();renderQuestion();startTimer();
}
function startTimer(){
  clearInterval(timerId);updateTimer();
  timerId=setInterval(()=>{secondsLeft--;updateTimer();if(secondsLeft<=0){clearInterval(timerId);finishQuiz(true);}},1000);
}
function updateTimer(){
  const m=Math.floor(Math.max(0,secondsLeft)/60),s=Math.max(0,secondsLeft)%60;
  $("timerText").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  const total=currentQuiz.questions.length*30;
  $("timerBar").style.width=(Math.max(0,secondsLeft)/total*100)+"%";
  $("timerBar").classList.toggle("warning",secondsLeft<=30);
  document.querySelector(".timer").classList.toggle("warning",secondsLeft<=30);
}
function renderQuestion(){
  const item=currentQuiz.questions[questionIndex],selected=selectedAnswers[questionIndex],letters=["A","B","C","D"];
  $("questionCounter").textContent=`Question ${questionIndex+1} of ${currentQuiz.questions.length}`;
  $("questionProgress").style.width=((questionIndex+1)/currentQuiz.questions.length*100)+"%";
  $("questionArea").innerHTML=`<div class="question-meta"><p class="question-number">QUESTION ${String(questionIndex+1).padStart(2,"0")}</p><span class="difficulty-badge ${String(item.level||"Basic").toLowerCase()}">${escapeHTML(item.level||"Basic")}</span></div><h3 class="question-text">${escapeHTML(item.q)}</h3><div class="options">${item.o.map((opt,i)=>`<button class="option-btn" data-option="${i}" ${selected!==null?"disabled":""}><span class="option-letter">${letters[i]}</span><span>${escapeHTML(opt)}</span></button>`).join("")}</div><div id="feedbackBox"></div>`;
  document.querySelectorAll("[data-option]").forEach(btn=>btn.addEventListener("click",()=>chooseAnswer(Number(btn.dataset.option))));
  if(selected!==null)showFeedback(selected);
  $("nextQuestion").disabled=selected===null;
  $("nextQuestion").textContent=questionIndex===currentQuiz.questions.length-1?"Finish quiz":"Next question →";
  $("answerStatus").textContent=selected===null?"Choose the best answer.":"Answer recorded.";
}
function chooseAnswer(index){
  if(selectedAnswers[questionIndex]!==null)return;
  selectedAnswers[questionIndex]=index;
  document.querySelectorAll("[data-option]").forEach(btn=>{const n=Number(btn.dataset.option);btn.disabled=true;if(n===currentQuiz.questions[questionIndex].a)btn.classList.add("reveal-correct");if(n===index)btn.classList.add(n===currentQuiz.questions[questionIndex].a?"selected-correct":"selected-wrong");});
  showFeedback(index);$("nextQuestion").disabled=false;$("answerStatus").textContent="Answer recorded.";
}
function showFeedback(index){
  const item=currentQuiz.questions[questionIndex],correct=index===item.a;
  $("feedbackBox").innerHTML=`<div class="feedback-box ${correct?"correct":"wrong"}"><strong>${correct?"✓ Correct!":"✕ Not quite."}</strong> ${escapeHTML(item.e)}</div>`;
}
function finishQuiz(timeUp=false){
  clearInterval(timerId);
  const questions=currentQuiz.questions;
  const correct=questions.reduce((n,q,i)=>n+(selectedAnswers[i]===q.a?1:0),0);
  const percent=Math.round(correct/questions.length*100);
  const duration=Math.max(0,Math.round((Date.now()-quizStartedAt)/1000));
  const user=getCurrentUser();
  const entry={name:user?.name||"Guest student",email:user?.email||"",category:currentQuiz.category,correct,total:questions.length,percent,duration,date:new Date().toISOString()};
  const scores=getScores();scores.push(entry);write(STORAGE.scores,scores.slice(-100));
  $("quizDialog").close();renderStats();
  $("resultHeading").textContent=timeUp?"Time is up!":percent>=80?"Excellent work!":percent>=50?"Good effort!":"Keep practicing!";
  $("resultMessage").textContent=timeUp?"Your time ran out. Review the answers and try again.":"Here is your performance summary. Review the explanations to strengthen your skills.";
  $("resultScore").textContent=percent+"%";$("resultFraction").textContent=`${correct} / ${questions.length} correct`;
  $("reviewList").innerHTML=questions.map((q,i)=>{const ok=selectedAnswers[i]===q.a;return `<div class="review-item"><strong><span class="review-status ${ok?"good":"bad"}">${ok?"✓":"✕"}</span>${i+1}. ${escapeHTML(q.q)}</strong><p>Your answer: ${selectedAnswers[i]===null?"Not answered":escapeHTML(q.o[selectedAnswers[i]])} · Correct answer: ${escapeHTML(q.o[q.a])}<br>${escapeHTML(q.e)}</p></div>`;}).join("");
  $("resultDialog").showModal();
}
function nextQuestion(){if(selectedAnswers[questionIndex]===null)return;if(questionIndex<currentQuiz.questions.length-1){questionIndex++;renderQuestion();}else finishQuiz(false);}
function closeQuiz(){clearInterval(timerId);$("quizDialog").close();}
function init(){
  $("year").textContent=new Date().getFullYear();
  renderCategories();renderAccount();renderStats();
  $("loginOpen").addEventListener("click",()=>openAuth("login"));
  $("heroLogin").addEventListener("click",()=>openAuth("register"));
  $("logoutBtn").addEventListener("click",logout);
  $("showLogin").addEventListener("click",()=>{authMode="login";updateAuthForm();$("authError").textContent="";});
  $("showRegister").addEventListener("click",()=>{authMode="register";updateAuthForm();$("authError").textContent="";});
  $("authForm").addEventListener("submit",handleAuth);
  $("nextQuestion").addEventListener("click",nextQuestion);
  $("quizClose").addEventListener("click",()=>{if(confirm("Exit this quiz? Your current attempt will not be saved."))closeQuiz();});
  $("resultClose").addEventListener("click",()=>$("resultDialog").close());
  $("backHome").addEventListener("click",()=>$("resultDialog").close());
  $("retryQuiz").addEventListener("click",()=>{$("resultDialog").close();startQuiz(lastCategory);});
  $("quizDialog").addEventListener("cancel",e=>{e.preventDefault();if(confirm("Exit this quiz? Your current attempt will not be saved."))closeQuiz();});
}
init();
