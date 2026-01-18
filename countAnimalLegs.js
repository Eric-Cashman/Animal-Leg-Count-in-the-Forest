function countFourLeggedAnimals(animals) {
    const legCount = {
        lion: 4, deer: 4, elephant: 4, horse: 4, dog: 4, cat: 4, 
        monkey: 2, parrot: 2, ostrich: 2,
        snake: 0, worm: 0,
        spider: 8, ant: 6, centipede: 100
    };

    let count = 0;

    for (const animal of animals) {
        if (legCount[animal] === 4) {
            count++;
        }
    } 

    return count;

}

module.exports = countFourLeggedAnimals;