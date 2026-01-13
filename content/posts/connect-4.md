+++
title = 'Connect 4 Monte Carlo Bot'
description = 'A formidable Connect 4 opponent which'
date = '2026-01-09T00:00:00-08:00'
draft = true
tags = ['games', 'algorithms']
custom_js = ['connect-4.js']
+++

This computer opponent uses a crude Monte Carlo tree search to dominate its opponents. The code is available here if you want to look at that garbage. The main concept behind this Monte Carlo decision making is that the bot will look at the current state of the game, then simulate as many games as possible dropping the pieces at random. After those simulations are completed, the bot can choose to drop its piece in the column that returned the best winning percentage. So go ahead - try to beat this fairly decent Connect 4 opponent in a game on the board below:

{{< raw-html >}}
<div id="game-container">
    <canvas id="connect-four" height="480" width="640" style="width: 100%;"></canvas>
    <canvas id="ai-output" height="100" width="640" style="width: 100%;"></canvas>
</div>

<span class="bottom-text">
The percentages underneath each column represent the percent of times dropping a piece in that column resulted in a win for the bot. The higher the percentage, the better the move (in theory). Taking the average win percentage of each column can give the bot a general "confidence" level on how likely they are to win the current game.
</span><p></p>
<span id="conclusion-simulated-games" class="bottom-text">
  You have played <span class="num-games game-stat">0</span> game<span class="games-plural">s</span>, while the Monte Carlo bot has finished a simulation of <span id="simulated-games" class="game-stat">0</span> total games.
</span><p></p>
<span class="bottom-text">
Not going to lie, this bot beats me more times than not. I can't figure out if this particular algorithm is good, or if I just suck at Connect 4. You can <a href="/contact">let me know</a> how competitive your games have been.
</span>
{{< /raw-html >}}
