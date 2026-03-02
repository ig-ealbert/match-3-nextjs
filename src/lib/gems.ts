import { GEMS } from "@/constants";

export function getRandomGem() {
  const randomNumber = Math.floor(Math.random() * GEMS.length);
  return GEMS[randomNumber];
}
