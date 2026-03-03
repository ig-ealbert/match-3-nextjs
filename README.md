# Match 3 Game in Next.js

## Overview

I wanted to learn how to do drag and drop in HTML5, so I made a match 3 game. It's not the same as Candy Crush or Bejeweled, not that I have played those, but it's close enough.

You can drag and drop any gem to any other orthogonally adjacent gem (up/down/left/right). It doesn't need to make a 3-match.

When you drop a gem, it crushes the board, which means it's possible to have matches on-board without them getting crushed until you make a move. It's also possible that gems you didn't interact with will get crushed, because the move triggers crushing on the whole board. After crushing, the gems above empty spaces fall, and then empty spaces are replaced with new gems (again, with no crushing if there are matches).

There's no end to the game, and no score. I'm just happy that it works (per unit tests). It was a good way to learn native drag and drop! And it's not bad for a day's worth of effort.

I considered doing something different like ensuring there were multiples of 3 in a given "set" of gems, and having the gems deplete when you make matches. Then the score would be easy to count in number of moves to clear all gems. But that kind of looked weird with the empty spaces and knowing you could move the gems through them.

## Getting Started

(First time only) Install the dependencies:

```bash
npm install
```

(Every time) Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Tests

Adding tests finally helped me figure out what was wrong with the `fall` function! Hooray for unit tests! (And yes, there were two things wrong with it.)

```bash
npm test
```

## Creation

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
