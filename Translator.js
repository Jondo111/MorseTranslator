Morse = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--", "-.", "---", ".--.",
         "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--..", "-----", ".----", "..---", "...--", "....-",
         ".....", "-....", "--...", "---..", "----.",];
let Input = document.getElementById("Input");
let Translation = document.getElementById("Translation")
let I = 0; 
let Bin;
Input.addEventListener("input", function (logAnyKey) 
{
    Bin = Input.value.charCodeAt(I);
        if(Bin >= 97 && Bin <= 122)
            Translation.innerHTML += Morse[Bin - 97] + " ";
        else if(Bin >= 65 && Bin <= 90)
            Translation.innerHTML += Morse[Bin - 65] + " ";
        else if(Bin >= 48 && Bin <= 57)
            Translation.innerHTML += Morse[Bin - 22] + " ";
        else if(Input.value.charAt(I) == " ")
            Translation.innerHTML += "/" + " ";

        if (Bin >= 48 && Bin <= 122 || Input.value.charAt(I) == " ")
            I++;
        else if(Input.value.charAt(I) == "")
        {
            Translation.innerHTML = Translation.innerHTML.substring(0, Translation.innerHTML.length - 1);
            for(let J = Translation.innerHTML.length - 1; Translation.innerHTML[J] != " " && Translation.innerHTML[J] != undefined; J--)
            {
                if (Translation.innerHTML[J - 1] == " " || Translation.innerHTML[J - 1] == undefined)
                    Translation.innerHTML = Translation.innerHTML.substring(0, J);
            }
            I--;
        }
});