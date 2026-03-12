# 8-Puzzle Game with A\* Solver

## Project Overview

This project is a **web-based implementation of the classic 8-Puzzle problem.**  
The game allows a user to manually solve the puzzle or use an **Artificial Intelligence solver based on the A\* search algorithm.**

The application includes features such as puzzle shuffling, move counting, solving time measurement, and an automatic solver that demonstrates how AI algorithms find optimal solutions.

This project demonstrates concepts from **Artificial Intelligence, heuristic search, and web development.**

## Problem Description

The **8-Puzzle** is a sliding puzzle consisting of:
* A **3 × 3 grid**
* **8 numbered tiles**
* **1 empty space**

The objective is to move the tiles until they reach the goal configuration.

Example Goal State:

>1 2 3  
>4 5 6  
>7 8 \_

Tiles can move **up, down, left, or right** into the empty space.

## Features

The application includes the following features:
* Interactive **tile movement**
* **Shuffle** function to generate a random puzzle
* **Move counter**
* **Timer** to track solving time
* **Automatic puzzle solving using A\***
* **Step-by-step animation** of the solution
* Detection of **already solved states**
* Generation of **solvable puzzles only**

## Technologies Used

The project is implemented using basic web technologies:

| Technology | Purpose |
| ---------- | ------- |
| HTML |  Structure of the webpage  
| CSS | Styling and layout  
| JavaScript | Game logic and AI solver

No external frameworks or libraries are required.

## Project Structure
```
8PuzzleGame 
├── index.html  
├── style.css  
├── script.js  
└── README.md
```
### index.html

Defines the layout of the webpage including the puzzle grid, buttons, timer, and move counter.

### style.css

Contains styling for the board, tiles, buttons, and overall page layout.

### script.js

Implements:
* Game mechanics
* Tile movement
* Shuffle logic
* Timer and move counter
* A\* search algorithm
* Animation of solution

## Artificial Intelligence Algorithm

The automatic solver uses the A\* Search Algorithm.

A\* is a heuristic search algorithm used to find the shortest path to the goal state.

The evaluation function used is:

>f(n) = g(n) + h(n)

Where:
* `g(n)` = cost from the start node to the current node
* `h(n)` = heuristic estimate of cost to reach the goal

## Heuristic Function

The solver uses the **Manhattan Distance heuristic.**

For each tile:

>distance = |x1 − x2| + |y1 − y2|

Where:
* `(x1, y1)` = current tile position
* `(x2, y2)` = goal position

The total heuristic value is the **sum of distances of all tiles from their goal positions.**

This heuristic is **admissible**, meaning it never overestimates the actual cost.

## How to Run the Project

1. Download or clone the project folder.

2. Ensure the following files are present:  
`index.html`  
`style.css`  
`script.js`

3. Open index.html in any web browser.

No additional setup or installations are required.

## How to Use

> 1.Click **Shuffle** to generate a random puzzle.  
><div align="center" style="display:flex; align-items:center; gap:10px;">
>  <img src="images/Shuffle1.png" width="100">
>  <span style="font-size:28px;">→</span>
>  <img src="images/Shuffle2.png" width="100">
></div>
---
> 2.Click tiles adjacent to the empty space to move them.  
><img src="images/Move.png" width="100">
---
> 3.The **move counter** and **timer** will update automatically.   
><img src="images/Counters.png" width="100">
---
> 4.Click *Auto Solve (A)\** to let the AI solve the puzzle.
><div align="center" style="display:flex; align-items:center; gap:10px;">
>  <img src="images/AutoSolve1.png" width="100">
>  <span style="font-size:28px;">→</span>
>  <img src="images/AutoSolve2.png" width="100">
></div>
---
> 5.The solver will display the solution step by step.  

## Learning Outcomes

This project demonstrates:
* Implementation of **search algorithms**
* Use of **heuristic functions**
* Problem representation in AI
* Basic **web application development**
* Event handling and DOM manipulation in JavaScript

## Possible Future Improvements

The following enhancements can be added in future versions:
* Visualization of **Open List and Closed List**
* Support for **4×4 (15-Puzzle)**
* **Difficulty levels**
* **Move history**
* **Best score tracking**
* Mobile-friendly UI

## Conclusion

The 8-Puzzle solver demonstrates how A**rtificial Intelligence techniques such as heuristic search can efficiently solve complex problems.** By combining A\* search with an intuitive web interface, the project provides both an interactive puzzle game and an educational tool for understanding AI algorithms.


<table>
<tr>
<td align="center">
<img src="Shuffle1.png" width="100">
</td>

<td align="center" style="font-size:28px; padding:0 20px;">
→
</td>

<td align="center">
<img src="Shuffle2.png" width="100">
</td>
</tr>
</table>