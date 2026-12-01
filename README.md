# dandilyland
<h1>How to use this??</h2>
So, it's currently in its bare bones stage, so all you can do reliably is click on the dice icon and while the dice is rolling click the screen to get a number you can move. It is way way glitchy rn, so don't expect much. Try it here! https://dandilyland.quinnzneedles.workers.dev/
<br>

<img width="1567" height="758" alt="image" src="https://github.com/user-attachments/assets/86cc3919-8af4-4945-bd57-9788576d0b83" />
<img width="1511" height="745" alt="image" src="https://github.com/user-attachments/assets/22f08813-1a5f-465c-ac46-fbf1cd734dca" />

<h1>Why did you make this??</h1>
<p>I've been fantasizing about this for a long while. Mostly the kill-tiles part where the player can get eaten by a bear, but I never felt ready because my art skills are nonexistent. 
  However, I decided to just start anyway because the idea was fun to me so screw visuals right? I made this in HTML canvas, it's my second game in canvas and though it was torture like the last one, I made a genuine effort to structure it well. I definitely overscoped, but I wanted this game to be so many things.</p>
<h1>How I made this</h1>
<p>I've tried my hardest to be more organized, so I separated the various functions into different mjs files:
- Map.mjs deals with the drawing of the tiles and which tiles are drawn. The tiles drawn are completely random and the code ensures they are drawn somewhat in a line, but not a perfect line.
  Player.mjs deals with the drawing of the player
  Input.mjs tracks what keys the player pressed
  Game.mjs deals with the actual making of the game
  MathMan.mjs isn't heavily used right now but is meant to keep track of stats like "luck" that will be implemented in the future.
  
</p>
<h1>Controls</h1>
Use the up icons on the right sidebar to move.
<br>
<br>
To read about the game you can refer to the very unfinished and currently inaccurate docs.html file in the pages folder of this repo :D. 
<h4 style="color: red">PS: Everything below me is just an idea and hasn't been implemented yet!! </h4>

<h2 style="font-family: Texturina; font-size: 3vw; margin-bottom: 2.3rem; margin-top: 2.4rem;">What is DandilyLand?</h2>
<p style="font-family: montserrat; font-size: 1.5vw; margin-bottom: 3rem;">Dandilyland is a board game where you roll a die and the die 
        tells you how many spaces to go. Sounds simple, yes? Well, it is structured similarly to candyland, 
        but there are different types of tiles you can land on that can determine whether you can beat the game or not. 
        More about those below. Whether you beat the game is based on pure math. If the math is against you, I am afraid you're not winnin :(

<p>Candyland, which this game is sort of inspired by, was a game designed to teach children how to count by rolling die and going the amount that the die said they should go. In the spirit of that, I think I should use as much math as possible in this project. Because have I suffered enough? I think not.</p>

<p>SO. You will be given the option to choose the character of Axle, Berry, Can, and Diamond.</p> 

<ul>
    <li> <b>Axle has STRENGTH</b>, so he is less likely to be affected by STATE or KILL tiles.</li>
    <li> <b>Berry has CHARM</b>, which gives him much morse of a chance of landing double numbers on the die.</li>
    <li> <b>Can has SMARTS</b>, which means he gets more of a score boost on quests tiles, and a chance of avoiding a kill tile.</li>
    <li><b> Diamond has LUCK</b>, which means there is less of a probability that you will land on bad tiles in general.</li>
</ul>

<p>  In the future this game will be multiplayer, but I can't deal w servers all in one week so uhh, you can choose! Enjoy!</p>


<h2 style="font-family: Texturina; font-size: 2.5vw;">The Objective</h2>
<p style="font-family: montserrat; font-size: 1.5vw;"><b> To survive for 200 tiles! After you pass or get to 200 tiles, You win! (not applicable rn)




<h2 style="font-family: Texturina; font-size: 3vw; margin-bottom: 2.3rem; margin-top: 2.4rem;">How to Play?</h2>
<p style="font-family: montserrat; font-size: 1.5vw; margin-bottom: 4rem;"> Click the dice icon on the bottom bar and move 
        that amount of spaces using the arrow key. 

</p>

