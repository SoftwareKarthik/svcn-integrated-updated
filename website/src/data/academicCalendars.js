// To enable a "View PDF" button, add the file path after "|", for example:
// B.Tech. I Year Academic Calendar|/docs/calendars/2023-24-btech-1.pdf
const rows = (text) => text.trim().split("\n").map((line) => line.split("|"));
const sems = (one, two) => [["Semester I", rows(one)], ["Semester II", rows(two)]];

export const CALENDARS = [
  ["2023-24", [["", rows(`
B.Tech. IV Year Academic Calendar
B.Tech. III Year Academic Calendar
B.Tech. II Year Academic Calendar
B.Tech. I Year Academic Calendar`)]]],
  ["2022-23", [["", rows(`
B.Tech-III-Yr-I-II-sem-AC-for-AY-2022-23
B.Tech-II-Yr-I-II-sem-AC-for-AY-2022-23
B.Tech-II-Yr-Revised-Academic-Calendar-for-AY-2022-23
B.Tech-IV-Yr-Academic-Calendar-for-AY-2022-23
B.Tech-I-Year-I-II-semesters-Academic-Calendar-for-AY-2022-23
Revised – B.Tech-III-Yr-AC-for-AY-2022-23`)]]],
  ["2021-22", sems(`
B.Tech-I-Yr-I-sem-Academic-Calendar
B.Tech-II-Yr-I-sem-Academic-Calendar
B.Tech-III-IV-Yr-I-sem-Academic-Calendar`, `
B.Tech-I-II-Academic-Calendar
B.Tech-II-Yr-II-sem-Academic-Calendar
Revised – B.Tech-II-II-Academic-Calendar
B.Tech-III-II-AC-for-AY-2021-22
B.Tech-IV-II-AC-for-AY-2021-22`)],
  ["2020-21", sems(`
B.Tech-I-Yr-I-sem-Academic-Calendar-for-AY-2020-21
B.Tech-I-Yr-I-sem-Class-Work-Extended-Circular
JNTUA-EB-R19-B.Tech-II-I-Revised schedule of I MID Exams
B.Tech-II-I-lateral-entry-AY-2020-21
B.Tech-II-I-Academic-Calendar-for-AY-2020-21
B.Tech-III-IV-Yr-I-sem-Academic-Calendar-for-AY-2020-21
B.Tech-Academic-Calendar
Answer sheet Nellore
Academic Calendar
(Revised) Academic Calendar dt. 10.11.2020`, `
10.04.2021 – UG-PG-Academic-Calendars-Instructions
B.Tech-I-II-Academic-Calendar-for-AY-2020-21
B.Tech-I-II-Academic-Calendar-for-AY-2020-21
B.Tech-II-II-III-II-Academic-Calendar-for-AY-2020-21
Revised B.Tech II & III Year II Sem 2020-2021 Academic Calendar
IV Year II Sem – 2020-21`)],
  ["2019-20", sems(`
B.Tech-Academic-Calendar-I Year
B.Tech-Academic-Calendar`, `
B.Tech-Academic-Calendar-IV Year II Sem
B.Tech-II & III Year
B.Tech-I-II-Academic-Calendar-for-AY-2019-20`)],
  ["2018-19", sems(`
1-1 Academic Calendar
2,3,4 B.Tech
Modified – B.Tech I – I
I Year I Sem – R15`, `
B.Tech-I-II-AC
AC – II & III Years – Second Sem
B.Tech-AC – IV Year II Sem`)],
  ["2017-18", sems(`
B.Tech Academic Calendar 2017-18
B.Tech I-I Academic Calendar
Revised I Year`, `
4-2 Academic Calendar
B.Tech IV Year
II & III – II
I-II
Revised 2,3 B.Tech`)],
  ["2016-17", sems(`
2,3,4 B.Tech AC
B.Tech II, III & IV Academic Calendar
I B.Tech I Sem AC
I-II Academic Calendar
II-II & III-II Academic Calendar`, `
I-II Academic Calendar
II-II & III-II Academic Calendar
IV-II Academic Calendar`)],
];
