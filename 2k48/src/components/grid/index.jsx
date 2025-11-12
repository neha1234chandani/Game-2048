import React from 'react';
import { useGame } from '../../hooks/useGame';
import Grid from './Grid';
import Controls from '../controls/Controls';
import GameInfo from '../gameInfo/GameInfo';

const GridGame = () => {
  const {
    grid,
    handleLeft,
    handleRight,
    handleUp,
    handleDown,
    handleAddRandom
  } = useGame();

  return (
    <>
      <GameInfo grid={grid} />
      <Grid grid={grid} />
      <Controls
        onLeft={handleLeft}
        onRight={handleRight}
        onUp={handleUp}
        onDown={handleDown}
        onAddRandom={handleAddRandom}
      />
    </>
  );
};

export default GridGame;
