const themes = [
        { backgroundColor: '#f0f8ff', color: 'black' },   
        { backgroundColor: 'black', color: 'black' },   
        { backgroundColor: '#ADFF2F', color: 'black' }, 
        { backgroundColor: '#1e90ff', color: 'black' }    
    ];
    let currentThemeIndex = 0;

    function toggleTheme() {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        const theme = themes[currentThemeIndex];
        document.body.style.backgroundColor = theme.backgroundColor;
        document.body.style.color = theme.color;
    }

  
    const trivia = [
        "Pikachu was initially designed to be unpopular.",
        "Arcanine was originally planned to be a Legendary Pokémon.",
        "Clefairy was initially Ash's intended Pokémon partner.",
        "Ditto can breed with almost any Pokémon.",
        "Meowth is one of the few Pokémon that can speak human language.",
        "Rhydon was the first Pokémon ever designed.",
        "Poliwag’s swirl is based on a real tadpole’s intestines.",
        "Eevee has the most evolutions of any Pokémon, with eight different forms.",
        "Wobbuffet's 'body' might actually be its tail!",
        "Gengar is thought to be Clefable’s shadow, given their similar shapes.",
        "Bulbasaur is the only dual-type starter in its base form.",
        "In Pokémon Yellow, Pikachu refused to evolve if given a Thunder Stone.",
        "Slowbro is one of the only Pokémon that can de-evolve if its Shellder tail is removed.",
        "Magikarp is based on an old Chinese legend about a carp that turns into a dragon.",
        "Meowth is inspired by the Japanese 'lucky cat' figurines called Maneki-neko."
    ];

    function displayTrivia() {
        const randomFact = trivia[Math.floor(Math.random() * trivia.length)];
        document.getElementById("trivia-text").innerText = randomFact;
    }
