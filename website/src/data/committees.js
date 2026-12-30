// Source: SVCN "Institute Level Committees & Responsibilities". Member rows are "Name|Designation|Role".
const c = (id, name, functions, members = "", intro = "The committee is responsible for the following.") => ({
  id, name, intro, functions, members: members.trim() ? members.trim().split("\n").map((row) => row.split("|")) : [],
});

export const COMMITTEES = [
  c("governing-body", "Governing Body", [
    "To formulate long range planning for the growth and development of the institute.",
    "To take decisions for the introduction of new programs of study at UG level.",
    "To approve civil works for the infrastructure development of the college.",
    "To work out measures for the creation and operation of R&D cell and consultancies.",
    "It finalizes the service conditions (selection, appointment, probation declaration, annual increment, scale of pay, promotion, training, regularization, ratification, deputation, lien, disciplinary matters etc.) of the staff, in consonance with State Government, AICTE and JNTUA stipulations.",
    "To finalize and approve proposals for research projects applied by the faculty to AICTE, UGC, DST and other funding agencies.",
    "It frames rules on the functioning of the accounts section and formats for maintenance of accounts, arranges their audit and reviews the audit report given by a qualified Chartered Accountant.",
    "It takes steps for internal audit of the expenditures.",
    "It formulates the rules and regulations relating to donations by others for the development of the institute.",
    "It monitors the functioning and progress of the institute in fulfilling the objectives of the sponsoring society.",
    "All transactions of the Governing Body are recorded with regular maintenance of minutes.",
  ], "", "Functions of the Governing Body."),
  c("finance", "Finance and Purchase Committee", [
    "Monitor budget requirements.", "Allocate budget to various departments.", "Monitor financial outflow and ensure improvements in financial practices.",
  ], `
Dr. C. Prakasa Rao|Principal|Chairman
Dr. J. Chandra Mouli|Director of Accounts|Convener
Mr. P. V. Narashimha Swami|Assistant Professor, Dept. of ECE|Member
Mr. M. Jeevan Kumar|Assistant Professor, Dept. of CSE|Member
Mr. K. Girish Kumar|Assistant Professor, Dept. of EEE|Member
Mr. V. Varun Kumar|Assistant Professor, Dept. of Mech|Member
Mr. S. Sreedhar|Assistant Professor, Dept. of H&S|Member`,
    "The Finance Committee advises the Governing Body on financial matters. It meets twice a year, or as and when required. It is responsible for the following."),
  c("rnd", "R&D Cell", [
    "Scrutinize research projects submitted by the faculty and recommend deserving projects to appropriate funding agencies for financial support.",
    "Scrutinize students’ project proposals to various agencies for financial support and recommend suitable projects.",
    "Examine applications from faculty members for sponsorship to higher education leading to M.Tech/MS/Ph.D. degrees.",
    "Examine applications from faculty and students for patents and awards and recommend them to the appropriate authorities.",
    "Examine research and consultancy projects and recommend suitable projects to pursue.",
  ], `
Dr. V. Anil Kumar|Professor, Department of EEE|Convener
Dr. D. Rajani|Associate Professor, Dept. of ECE|Member
Dr. P. S. R. K. Prasad|Professor, Dept. of H&S|Member
Mr. S. M. Shafee|Associate Professor, Dept. of Mech|Member
Dr. D. V. Harsha Vardhan|Professor, Dept. of H&S|Member
Mr. M. Praveen Kumar|Assistant Professor, Dept. of CSE|Member`),
  c("iiic", "Industry Institute Interaction Cell", [
    "To enter into MoUs with industries, academic institutions and research organizations.", "To arrange industrial visits and training facilities.", "To undertake industry related projects.", "To arrange internships.", "To arrange seminars and workshops on industry needs.",
  ], `
Dr. D. V. Harsha Vardhan|Professor, Dept. of EEE|Convener
Mr. S. M. Shafee|Associate Professor, Dept. of ECE|Member
Mr. G. Vidya Sagar|Professor, Dept. of H&S|Member
Mr. T. Srikanth|Associate Professor, Dept. of Mech|Member
Mr. P. Mohana|Professor, Dept. of H&S|Member
Mr. V. Varun Kumar|Assistant Professor, Dept. of CSE|Member
Mr. D. Naresh|Assistant Professor, Dept. of CE|Member`),
  c("library", "Library Committee", [
    "Purchase of text books, reference books, NPTEL and other learning material as required by the departments and HODs.",
    "Finalization of yearly budget, space and furniture requirements, human resource requirements etc.",
    "Subscribing to new journals and renewing old journals.", "Maintenance of the digital library and its usage.", "Stock verification and annual audits.", "Automation of library operations.",
  ], `
Dr. C. Prakasa Rao|Principal|Chair Person
Dr. V. Anil Kumar|Vice Principal|Chief Coordinator
Dr. D. Rajani|Associate Professor, Dept. of ECE|Deputy Coordinator
Mr. S. Sreedhar|Assistant Professor, Dept. of H&S|Member
Mrs. Y. Supriya|Assistant Professor, Dept. of H&S|Member
Mr. P. Ravi Kumar|Assistant Professor, Dept. of ECE|Member
Ms. G. Usha Rani|Assistant Professor, Dept. of ECE|Member
Mr. R. Prapul Kumar|Assistant Professor, Dept. of CSE|Member
Mrs. V. S. V. Harika|Assistant Professor, Dept. of CSE|Member
Mr. S. S. Ravi Shankar|Assistant Professor, Dept. of ME|Member
Mrs. K. Ratna Jyothi|Assistant Professor, Dept. of EEE|Member
Ms. SD. Farhana Tabasum|Assistant Professor, Dept. of CE|Member
Mr. L. Venkateswarlu|Chief Librarian|Convenor`),
  c("anti-ragging", "Anti-Ragging Committee", [
    "Address senior students about anti-ragging activity, advising 2nd B.Tech students in particular to stay away from such things.",
    "Monitor senior students inside and outside the college campus through staff volunteers.",
    "Display posters about ragging and its consequences at prominent places.",
    "Organize counselling for students by police and judiciary personnel about ragging and its consequences.",
    "Inform freshers about the committee’s activities and encourage them to approach its members about any issue pertaining to ragging.",
    "Receive complaints from freshers about ragging incidents, enquire, and inform the authorities of the findings for appropriate action.",
  ], `
Dr. C. Prakasa Rao|Principal|Chair Person
Dr. PSRK Prasad|HOD, Dept. of H&S|Nodal Officer
Dr. V. Anil Kumar|HOD, Dept. of EEE|Member
Mrs. B. Supraja|HOD, Dept. of CE|Member
Dr. T. Subrahmanyam|Associate Professor, Dept. of H&S|Member
Mr. P. Rajesh|Assistant Professor, Dept. of ECE|Member
Mr. M. Praveen Kumar|Assistant Professor, Dept. of CSE|Member
Mrs. Mercy Lydia|Assistant Professor, Dept. of ME|Member
Mr. P. Narasimha Swami|Assistant Professor, Dept. of ECE|Member
Mrs. S. Narmadha|Assistant Professor, Dept. of EEE|Member`),
  c("grievance", "Grievance Redressal Committee", [
    "Communicate to all students and staff of the institute about the formation of the committee and its members.",
    "Receive complaints and grievances from students, faculty and non-teaching staff relating to teaching, examinations, evaluations, amenities, facilities, gender discrimination, ragging and indiscipline.",
    "Enquire and report to the Principal or Management with recommendations for redressal and further enquiry if required.",
  ], `
Dr. C. Prakasa Rao|Principal|Chair Person
Dr. D. V. Harshavardhan|Professor, Dept. of H&S|Convenor
Mrs. M. Mercy Lydia|Assistant Professor, Dept. of ME|Member
Mr. P. V. Nasimha Swamy|Assistant Professor, Dept. of ECE|Member
Mr. T. Srikanth|Assistant Professor, Dept. of EEE|Member
Mrs. I. Shalini|Assistant Professor, Dept. of CSE|Member
Mr. D. Naresh|Assistant Professor, Dept. of CE|Member
Dr. Ch. Chandra Sekhar|Professor, Dept. of H&S|Member
Mr. V. Sesha Sai Raman|Student, Dept. of ECE|Student Member
Mr. N. Sai Dileep|Student, Dept. of CSE|Student Member
Mr. M. Yashwanth|Student, Dept. of EEE|Student Member
Mr. T. Mahendra|Student, Dept. of CE|Student Member
Mr. G. Hitesh Sainadh|Student, Dept. of ME|Student Member`),
  c("disciplinary", "Disciplinary Committee", [
    "Maintain discipline in the college campus.", "Monitor and maintain the dress code.", "Resolve disputes among students, if any.", "Encourage students to be regular and responsive.", "Report and recommend corrective actions on defaulters.",
  ], `
Mr. P. Nagendra Babu|Assistant Professor, Dept. of CSE|Chair Person
Mr. M. Jeevan Kumar|Assistant Professor, Dept. of CSE|Member
Mr. SK. Zakir Hussain|Assistant Professor, Dept. of ME|Member
Mr. A. Hemanth Kumar|Assistant Professor, Dept. of ECE|Member
Mr. N. Sudarshan Rao|Assistant Professor, Dept. of EEE|Member
Mr. D. Naresh|Assistant Professor, Dept. of CE|Member
Mr. M. Venkateswarlu|Assistant Professor, Dept. of H&S|Member`),
  c("planning", "Planning & Development Committee", [
    "Periodically monitor the conduct of training programs for faculty members.",
    "Monitor faculty development programs organized by SVCN and encourage faculty to attend them, along with seminars, conferences and industrial visits.",
    "Monitor periodical class tests for students and their evaluation process.", "Monitor the teaching methodologies adopted by teachers.",
    "Suggest value added courses, guest lectures and seminars for students.", "Monitor various developmental activities.",
  ], `
Dr. K. Venkata Nagendra|Professor, Dept. of CSE|Chair Person
Mr. C. Prapulla Kumar|Assistant Professor, Dept. of CSE|Member
Mr. S. Hareesh|Assistant Professor, Dept. of ECE|Member
Mr. P. Ramesh|Assistant Professor, Dept. of EEE|Member
Mrs. B. Haritha Bai|Assistant Professor, Dept. of ME|Member
Mrs. G. Geetha|Assistant Professor, Dept. of H&S|Member
Dr. K. Vijaya Kumar|Professor, Dept. of ME|Member`),
  c("nss", "NSS Committee", [
    "Blood donation and eye camps.", "Rain water harvesting programmes.", "Clean and green programs.", "Road safety rallies.",
    "Cash and material support such as blankets, clothes and fruits to orphanages and old age homes.",
    "Collection of donations for people affected by natural calamities like floods.", "General socio-environmental activities.", "AIDS awareness programs.", "Drinking water supply in summer.",
  ], `
Dr. T. Subramanyam|Associate Professor, Dept. of H&S|Chair Person
Mr. K. Venkaiah|Assistant Professor, Dept. of EEE|Member
Mrs. CH. Naveena Kumari|Assistant Professor, Dept. of ECE|Member
Mrs. V. S. V. Harika|Assistant Professor, Dept. of CSE|Member
Mr. M. R. S. Subramanyam|Assistant Professor, Dept. of ME|Member
Ms. SD. Farhana Tabasum|Assistant Professor, Dept. of CE|Member
Mr. D. Ramana|Assistant Professor, Dept. of H&S|Member`),
  c("transport", "Transportation Committee", [
    "Ensure proper maintenance, servicing and periodic speed locking of buses, and arrange well experienced drivers.",
    "Instruct drivers regularly to be very careful while driving.",
    "Instruct students not to indulge in unacceptable behaviour, especially towards girl students.",
    "Prepare route schedules specifying timings.", "Receive complaints from students, faculty and drivers and take necessary action.",
  ], `
Dr. Ch. Chandra Sekhar|Professor, Dept. of H&S|Convenor
Mr. B. Goutham|Assistant Professor, Dept. of H&S|Member
Mr. E. Venkateswarulu|Assistant Professor, Dept. of ECE|Member
Mr. T. Raja Mohan Reddy|Assistant Professor, Dept. of CSE|Member
Mr. V. Abhinay|Assistant Professor, Dept. of ME|Member
Mr. D. Naresh|Assistant Professor, Dept. of CE|Member
Mr. SD. Liyakath|Assistant Professor, Dept. of EEE|Member`),
  c("iqac", "IQAC", [
    "Ensure timely, efficient and progressive performance of academic, administrative and financial tasks.",
    "The relevance and quality of academic and research programmes.",
    "Equitable access to and affordability of academic programmes for various sections of society.",
    "Development and application of quality benchmarks for the academic and administrative activities of the institution.",
  ], `
Dr. C. Prakasa Rao|Principal|Chair Person
Dr. D. Rajani|Associate Professor, Dept. of ECE|IQAC Coordinator
Mrs. M. Mercy Lydia|Assistant Professor, Dept. of ME|Deputy IQAC Coordinator
Mr. Chandra Mouli Jyothi|Administrative Officer|Management Member
Mr. P. Krishna Chaitanya|Director Administration|Management Member
Mr. T. Murali|Senior Manager, Sri Kalahasthi Pipes LTD|Industry Representative
Dr. V. Anil Kumar|Professor, Dept. of EEE|Member
Dr. P. S. R. K. Prasad|Professor and HOD, Dept. of H&S|Member
Mr. M. Praveen Kumar|Assistant Professor, Dept. of CSE|Member
Mr. P. Rajesh|Assistant Professor, Dept. of ECE|Member
Mr. S. M. Shafee|Associate Professor, Dept. of ME|Member
Mrs. B. Supraja|Assistant Professor, Dept. of CE|Member
Mr. Y. V. Niranjan Kumar|Assistant Professor & Officer Incharge|Member
Mr. L. Venkateswar Rao|Chief Librarian|Member
Mr. K. Srikanth|Training & Placement Officer|Member
Mr. D. Naresh|Assistant Professor, Dept. of CE|Alumni Representative
Mr. K. V. Karthik|Student|Student Representative
Mrs. M. Usha Rani|Parent|Parent Representative
Mr. R. Prasad|Physical Director|Sports Representative`),
  c("academic-audit", "Academic Audit Committee", [
    "Evaluate the performance of departments, appreciate their achievements and suggest further improvement in the quality of teaching, research, administration and extra-curricular activities.",
    "Encourage departments and programs to evaluate their education quality processes.",
    "Oversee academic affairs and make recommendations to the Principal about academic programs and strategic priorities.",
  ], `
Dr. C. Prakasa Rao|Principal|Chair Person
Mrs. B. Supraja|Assistant Professor, Dept. of CE|Convenor
Mrs. SD. Mousin|Assistant Professor, Dept. of H&S|Member
Mr. S. Sreedhar|Assistant Professor, Dept. of H&S|Member
Mr. T. Srikanth|Assistant Professor, Dept. of EEE|Member
Mr. V. Abhinay|Assistant Professor, Dept. of ME|Member
Mrs. A. Mary|Assistant Professor, Dept. of ECE|Member
Mr. S. Mahesh|Assistant Professor, Dept. of ECE|Member
Mrs. CH. Chitra Rupa|Assistant Professor, Dept. of CSE|Member
Mrs. V. S. V. Harika|Assistant Professor, Dept. of CSE|Member`),
  c("sc-st", "SC & ST Committee", [
    "Counsel and guide SC/ST students to manage academic and personal issues of college life effectively.",
    "Ensure an environment where all such students feel safe and secure.",
    "Provide prompt counselling for any emotional emergencies arising from any event on campus.",
    "Provide a mechanism to redress grievances of SC/ST students, if any.",
    "Ensure protection and reservation as provided in the Constitution of India.",
    "Arrange special opportunities to enhance career growth.",
    "Make SC/ST students aware of scholarship programs of the State Government, Central Government and AICTE.",
  ], `
Dr. PSRK Prasad|Dean of Academics|Chair Person
Dr. K. Venkata Nagendra|Professor – CSE|Coordinator
Dr. D. Rajani|Assoc. Professor – ECE|Member
Dr. K. Gunavardhan|Assoc. Professor – EEE|Member
Dr. T. Subrahmanyam|Assoc. Professor – H&S|Member
Mr. P. Rajesh|Assoc. Professor – ECE|Member
Mrs. B. Supraja|Asst. Professor – Civil|Member
Mr. P. V. Narasimha Swami|Assoc. Professor – ECE|Member`),
  c("icc", "Internal Complaint Committee", [
    "Make students aware of gender equity.", "Motivate and inspire girl students in their pursuit of excellence.",
    "Educate girl students on women-specific health issues and measures to be taken.",
    "Encourage greater participation and develop responsible, value-oriented leadership in female students.",
    "Promote awareness of their social and legal rights and equip them to stand against gender violence and discrimination.",
    "Create conducive counselling for female students to share their problems.",
  ], `
Dr. P. Kalyani|Professor & HOD – AI&DS|Chair Person
Mrs. M. Mercy Lydia|Asst. Professor & HOD – ME|Coordinator
Mrs. S. Narmadha|Assoc. Professor – EEE|Member
Ms. D. Bharani|Student – ECE Dept.|Student Member
Ms. G. Manvitha|Student – CSE Dept.|Student Member
Ms. G. Divya|Student – EEE Dept.|Student Member
Mrs. S. V. Vijaya Lakshmi|Advocate|Legal Advisory Member`),
];
