"use client";
import Image from "next/image";
import React from "react";
import { ROWS, COLUMNS } from "@/constants";
import { getRandomGem } from "@/lib/gems";
import { isValidSwap } from "@/lib/move";
import { replace } from "@/lib/replace";
import { crush } from "@/lib/crush";

export default function Home() {
  const [gridGems, setGridGems] = React.useState<string[][]>([]);
  React.useEffect(initializeGrid, []);

  const [draggedGem, setDraggedGem] = React.useState<number[]>([]);

  function initializeGrid() {
    const grid = [];
    for (let i = 0; i < ROWS; i++) {
      const row = [];
      for (let j = 0; j < COLUMNS; j++) {
        row.push(getRandomGem());
      }
      grid.push(row);
    }
    setGridGems(grid);
  }

  function dragStart(row: number, col: number) {
    setDraggedGem([row, col]);
  }

  function drop(row: number, col: number) {
    if (isValidSwap(draggedGem, [row, col])) {
      swapGems(draggedGem, [row, col]);
    }
  }

  function swapGems(source: number[], target: number[]) {
    if (source.length === 2 && target.length === 2) {
      const newGrid = structuredClone(gridGems);
      const tempGem = gridGems[source[0]][source[1]];
      newGrid[source[0]][source[1]] = newGrid[target[0]][target[1]];
      newGrid[target[0]][target[1]] = tempGem;
      setDraggedGem([]);
      const crushed = crush(newGrid);
      const replaced = replace(crushed);
      setGridGems(replaced);
    }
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
                    onDragStart={() => dragStart(rowIndex, colIndex)}
                    onDragOver={(e) => e.preventDefault()}
                    onDragEnter={(e) => e.preventDefault()}
                    onDragLeave={(e) => e.preventDefault()}
                    onDrop={() => drop(rowIndex, colIndex)}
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
