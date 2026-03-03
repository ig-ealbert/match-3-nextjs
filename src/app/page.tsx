"use client";
import Image from "next/image";
import React from "react";
import { initializeGrid } from "@/lib/gems";
import { isValidSwap, swapGems } from "@/lib/move";
import { replace } from "@/lib/replace";
import { crush } from "@/lib/crush";

export default function Home() {
  const [gridGems, setGridGems] = React.useState<string[][]>([]);
  React.useEffect(() => setGridGems(initializeGrid()), []);

  const [draggedGem, setDraggedGem] = React.useState<number[]>([]);

  function dragStart(row: number, col: number) {
    setDraggedGem([row, col]);
  }

  function drop(row: number, col: number) {
    if (isValidSwap(draggedGem, [row, col])) {
      const swapped = swapGems(gridGems, draggedGem, [row, col]);
      const crushed = crush(swapped);
      const replaced = replace(crushed);
      setGridGems(replaced);
      setDraggedGem([]);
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
                    loading={"eager"}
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
