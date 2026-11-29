const BASE_URL ="https://api.frankfurter.dev/v2/rate";

let dropdowns = document.querySelectorAll('.select');

for(let options of dropdowns)
{
    for(curr in countryList)
    {
        let newOption = document.createElement('option');
        newOption.innerText = curr;
        newOption.value = curr;
        if(options.name === "from" && curr === "USD")
        {
            newOption.selected = "selected";
        }
        else if (options.name === "to" && curr === "INR")
        {
            newOption.selected = "selected";
        }
        options.append(newOption);
    }
}


let fromSelect = document.querySelector('#fromSelect');
let fromImage = document.querySelector('#fromImage');

let toSelect = document.querySelector('#toSelect');
let toImage = document.querySelector('#toImage');

function changeFlag(dropdown,image)
{
    let currCurrency = dropdown.value;
    let countryCode = countryList[currCurrency];
    
    image.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

fromSelect.addEventListener("change",() =>
{
    changeFlag(fromSelect,fromImage);
});

toSelect.addEventListener("change",() =>
{
    changeFlag(toSelect,toImage);
});

let Input = document.querySelector('.currencyInput');
let exchangeBtn = document.querySelector('.getExchange');
let result = document.querySelector('.resultValue');

exchangeBtn.addEventListener("click",convertCurrency);

async function convertCurrency()
{
    let inputValue = Input.value;
    let fromValue = fromSelect.value;
    let toValue = toSelect.value;

    if(inputValue < 1 || inputValue === "")
    {
        alert("Amount Undefied");
    }

    let link = `${BASE_URL}/${fromValue}/${toValue}`;
    let resolve = await fetch(link);
    let resolvedData = await resolve.json();
    let rate = resolvedData.rate;

    let finalValue = Math.round(inputValue * rate);

    result.innerHTML = `<p>${inputValue} ${fromValue} = ${finalValue} ${toValue}</p>`;

}

