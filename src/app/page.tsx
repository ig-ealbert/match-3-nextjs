"use client";
import Image from "next/image";
import React from "react";
import { GEMS, ROWS, COLUMNS } from "@/constants";

export default function Home() {
  const [gridGems, setGridGems] = React.useState<string[][]>([]);
  React.useEffect(initializeGrid, []);

  function initializeGrid() {
    const grid = [];
    for (let i = 0; i < ROWS; i++) {
      const row = [];
      for (let j = 0; j < COLUMNS; j++) {
        const randomNumber = Math.floor(Math.random() * GEMS.length);
        const randomGem = GEMS[randomNumber];
        row.push(randomGem);
      }
      grid.push(row);
    }
    setGridGems(grid);
  }

  function dragStart() {
    // TODO;
  }

  function drop() {
    // TODO;
  }

  return (
    <div>
      <table>
        <tbody>
          {gridGems.map((row, rowIndex) => (
            <tr key={`row${rowIndex}`}>
              {row.map((gem, colIndex) => (
                <td key={`row${rowIndex}col${colIndex}`}>
                  <Image
                    alt={gem}
                    src={`/${gem}`}
                    height={50}
                    width={50}
                    draggable={true}
                    onDragStart={dragStart}
                    onDragOver={(e) => e.preventDefault()}
                    onDragEnter={(e) => e.preventDefault()}
                    onDragLeave={(e) => e.preventDefault()}
                    onDrop={drop}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
