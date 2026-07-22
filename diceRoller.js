function rollDice()
{
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];
    for (let i = 0; i < numOfDice; i++)
    {
        const value = Math.floor(Math.random() * 6) + 1;// random number between 1 and 6
        values.push(value);
        const image = `<img src="images/${value}.png" alt="Dice ${value}">`;
        images.push(image);
    }
    diceResult.textContent = `Dice : ${values.join(", ")}`;
    diceImages.innerHTML = images.join("");
    for (let i = 0; i < values.length -1 ; i++)
    {
        if (values[i] == values[i + 1])
        {
            document.getElementById("luckyMessage").textContent = "What a Lucky, Man !";
            document.getElementById("luckyMessage").style.color = 'red';
        }
        else
        {
            document.getElementById("luckyMessage").textContent = "";
            break;
        }
    }


}