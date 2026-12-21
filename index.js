// Sample Button
const samplebtn = document.getElementById('sample');
let sample =  ["Sample1", "Sample2", "Sample3", 'Sample4', 'Sample5']

 
if (samplebtn){
    samplebtn.onclick = function(){
        const randomizer = Math.floor(Math.random() * sample.length);
        document.getElementById('sample_lyrics').textContent = sample[randomizer];
         
    }
}

// Mudestic

const musiCard = {
    OPM: [
        {
        lyrics:[
            "Cause it's 12:51 and I thought my feelings were gone",
            "Pag-ibig ko'y sana mapansin",
            "Ako'y alipin ng pagibig mo",
            "Nandito ako, umiibig sa 'yo",
            "Walang papantay sa'yo",
            "Gusto kita",
            "Walang papantay sa 'yo, tunay kagandahan mo",
            "Kabisado ko na ang tamis ng iyong labi",
            "May pag-asa bang makilala ka?",
            "Ibibigay ko ang lahat",
            "Kalapastangan ang 'di Ka ibigin",
            "Pangarap lang kita",
            "Hindi na makalaya",
            "Gusto kong ibigay buhay na gusto mo",
            "Ayaw kitang pilitin kung 'di ka pa handa"
        ]
        }
    ],
    POP: [
        {
        lyrics: [
            "I think about you",
            "I couldn't be there",
            "Wishing on every one that you'd be mine",
            "Ako pa ba?",
            "All I do is win",
            "Just between us i remember it, all too well",
            "You can count on me",
            "Do you get dejavu?",
            "I think I'm falling for you",
            "I wanna be yours",
            "Maybe the greatest love of all is who the eyes can't see",
            "My head is full of poison, my heart is full of doubt",
            "I just can't imagine how you could be so okay now that I'm gone",
            "It's not the same as it was",
            "I'm so scared to fall in love"

        ]

        }
    ],
    RAP:[
        {
            lyrics:[
                "Gusto ko sabihin na sa'kin ka lang",
                "Handa kitang ipaglaban",
                "Be humble",
                "Instead of spreading love, we spreading animosity",
                "Ang matamaa'y huwag magalit",
                "Mahalaga ka sa 'kin, dapat malaman mo",
                "Pagdating sa 'yo tanggal dalawang sungay ko",
                "Dapat Groovy ka lang",
                "I am whatever I am",
                "All i do is win",
                "Kasi kahit parang kaibigan lang kita ikaw na yung mahal ko",
                "I'm a educated fool with money on my mind",
                "Gusto ko sana lumalim ang ating pagsasama",
                "You don't wanna be alone",
                "Living young and wild and free"
            ]
        }
    ],
    INDIE:[
        {
            lyrics:[
                "Akin ka na lang",
                "If you can't survive, just try",
                "Minsan siya'y para sa iyo, pero minsan siya'y paasa",
                "Don't be a stranger",
                "I'm in love with someone but I'm not sure",
                "I wanna be yours",
                "Iiwas ba o titingin",
                "Heavy thoughts when it gets late",
                "I would love just to be stuck to your side",
                "Umaasa",
                "I wish i could be the one to love you more",
                "Sino ba naman ako para isipin mo",
                "Take me back to the night we met",
                "Nobody said it was easy",
                "Who am i to ask for more?"
            ]
        }
    ]

};

let selectedgenre = "";
function selectGenre(genree){
    selectedgenre = genree;



// A loop so that the divs don't stack up to each other

const Genres = document.querySelectorAll('#songlist > div');
for (let i = 0; i < Genres.length; i++){
    Genres[i].style.display = 'none';
    Genres[i].style.opacity = "0";
}

const selectedDiv = document.querySelector('.' + genree);
selectedDiv.style.display = 'block';
selectedDiv.style.opacity = "1";
}

function lyricgen(){
    const output = document.getElementById('lyric');

    if (selectedgenre === ""){
        output.textContent = "Please select a Genre first";   
    }   else{
            const songs = musiCard[selectedgenre];
            const randomSong = Math.floor(Math.random() * songs.length);
        const chosenSong = songs[randomSong];

        const randomLyric = Math.floor(Math.random() * chosenSong.lyrics.length);
        const chosenLyric = chosenSong.lyrics[randomLyric];

        output.textContent = `"${chosenLyric}"`;
        }
        output.style.opacity = "1";
        
}

