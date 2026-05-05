let t = prompt(` Inserisci la temperatura di oggi in gradi Celsius`);

// if (t < 20 && t > 0){
//     console.log(`Non ci sono più le mezze stagioni`);
    
// }else if (t >= 30){
//     console.log(`lu mare, lu sole, lu ientu`);
    
// }else if (t < 30 && t >= 20){
//     console.log(`Mi dia una peroni sudata`);
    
// }else if (t < 0 && t >= -10){
//     console.log(`Non è tanto il freddo quanto l'umidità`);
    
// }else if (t < -10){
//     console.log(`Copriti...ancora ti raffreddi`);
    
// }

switch (true){
    case (t < 20 && t > 0):
        console.log(`Non ci sono più le mezze stagioni`);
        break;
    case (t >= 30):
        console.log(`lu mare, lu sole, lu ientu`);
        break;
    case (t < 30 && t >= 20):
        console.log(`Mi dia una peroni sudata`);
        break;
    case (t < 0 && t >= -10):
        console.log(`Non è tanto il freddo quanto l'umidità`);
        break;
    case (t < -10):
        console.log(`Copriti... ancora ti raffreddi`);
        break;
            
}