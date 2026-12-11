# AI Prompt Improvement – Real Project Examples

## 1. Fresher Hub – Team Directory JavaScript Bug

### Project context

Module: Team Directory

Technology: HTML, Tailwind CSS, Vanilla JavaScript

Branch: feature/team-directory

## A. Vague prompt

"1)My delete button is not working, fix it."

B. Improved prompt

Goal: Fix the remove team member functionality in the Team Directory module. When I click the Remove button, the selected team member should be deleted successfully.

Context: team.js is attached. I am working on the Team Directory module of my Fresher Hub project using plain JavaScript. The remove team member functionality has a bug.

Constraints: plain JavaScript and fetch, no new packages,Use the existing project structure and coding style.Don't change the HTML structure or the db.json shape.,Reuse existing functions and API methods wherever possible.

Output: first explain the cause in 2-3 lines, then show only
the changed function.

Done when: the team member disappears without a page refresh, and
the other team member still show.No errors appear in the browser console.
**Correct solution:**
try {
const response = await fetch(`${API_URL}/${memberId}`, {
method: "DELETE",
});

    In my old code not pass memberId.

## Result:

The improved prompt provides a more correct and usable answer because it includes the actual code, expected behaviour and constraints.

## 2. Mini Project 3 – Gym Database SQL Report

### Project context

- Project: Gym Management Database
- Database: MySQL 8
- Tables: Members, Memberships, Classes, Trainers, Bookings and payment_member.
- Requirement: most popular classes in gym.

### A. Vague prompt

"2)Write SQL query to find most popular classes in gym."

### B. Improved prompt

Goal: Write an SQL query to generate a report showing the most popular gym classes based on the number of members booking each class.

Context: gym_db is attached. The gym has members who book different classes. Each class is assigned to a trainer. The gym wants to identify which classes are most popular among members.

Constraints:Use MySQL 8 syntax.Use the existing database tables and relationships.Use JOINs and aggregate functions where required.Count valid bookings only; exclude cancelled bookings.Do not change the existing database structure.Do not use unnecessary subqueries.

Output: First, explain the SQL approach briefly,Provide the complete SQL query. Display class name, trainer name, and total booking count.

Done when: The report displays all gym classes.Classes with more bookings appear first.Each class's booking count is correct.The report executes successfully in MySQL Workbench.

**Correct solution:**
select c.class_name,count(b.booking_id) as total_attand from classes c
join bookings b on c.class_id=b.class_id
WHERE b.attendance_status = 'present' group by c.class_name order by total_attand desc

## 4. Conclusion

Prompt quality affects AI-generated results.

A vague prompt does not provide enough information about the project;
An improved prompt includes:

- Project context,Programming language and technology, Actual code or database structure, Expected output & Constraints.

Give AI the right context instead of asking only for a solution.
